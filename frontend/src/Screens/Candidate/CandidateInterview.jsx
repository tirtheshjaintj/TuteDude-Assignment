import React, { useEffect, useRef, useState, useCallback } from "react";
import * as faceMesh from "@mediapipe/face_mesh";
import { Camera } from "@mediapipe/camera_utils";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import * as tf from "@tensorflow/tfjs";
import { uploadVideo } from "../../api/Services/Candidate.jsx";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingOverlay from "./components/LoadingOverlay.jsx";

// Optimized CandidateInterview component
// - removed socket usage
// - still records + logs events locally

export default function CandidateInterview() {
  const { id } = useParams();
  const navigate = useNavigate();

  // refs
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const cameraRef = useRef(null);
  const faceMeshRef = useRef(null);
  const objectModelRef = useRef(null);
  const offscreenCanvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);

  // timers / bookkeeping
  const noFaceTimer = useRef(null);
  const lookAwayTimer = useRef(null);
  const lastObjectDetect = useRef(0);

  // state
  const [loading, setLoading] = useState(true);
  const [recording, setRecording] = useState(false);
  const [events, setEvents] = useState([]);
  const eventsRef = useRef([]);
  const [submitting, setSubmitting] = useState(false);
  const [objectActive, setObjectActive] = useState(false);

  // configurable throttles
  const FACE_PROCESS_INTERVAL = 200; // ms (approx 5 fps)
  const OBJECT_PROCESS_INTERVAL = 2000; // ms (once every 2s)

  // log helper (now only updates state, no socket)
  const logEvent = useCallback((type, duration = 0) => {
    const ev = { type, timestamp: new Date(), durationMs: duration };
    eventsRef.current.push(ev);
    setEvents((p) => [...p, ev]);
  }, []);

  // initialize TF backend once
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await tf.setBackend("webgl");
      } catch (e) {
        await tf.setBackend("cpu");
      }
      if (mounted) console.log("TF backend:", tf.getBackend());
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // lazy load coco-ssd only after camera stream is ready
  const loadObjectModel = useCallback(async () => {
    if (objectModelRef.current) return;
    try {
      const model = await cocoSsd.load();
      objectModelRef.current = model;
      setObjectActive(true);
      console.log("coco-ssd loaded");
    } catch (e) {
      console.error("coco load err", e);
      setObjectActive(false);
    }
  }, []);

  // audio detection loop (lightweight)
  const startAudioMonitoring = useCallback(
    (stream) => {
      try {
        audioContextRef.current =
          new (window.AudioContext || window.webkitAudioContext)();
        const source = audioContextRef.current.createMediaStreamSource(stream);
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        source.connect(analyserRef.current);

        const data = new Uint8Array(analyserRef.current.frequencyBinCount);
        const check = () => {
          if (!analyserRef.current) return;
          analyserRef.current.getByteFrequencyData(data);
          const avg = data.reduce((a, b) => a + b, 0) / data.length;
          if (avg > 40) {
            if (
              !eventsRef.current.some(
                (e) =>
                  e.type === "BACKGROUND_VOICE_DETECTED" &&
                  Date.now() - new Date(e.timestamp) < 30000
              )
            ) {
              logEvent("BACKGROUND_VOICE_DETECTED");
            }
          }
          requestAnimationFrame(check);
        };
        check();
      } catch (e) {
        console.warn("audio monitoring unavailable", e);
      }
    },
    [logEvent]
  );

  // start camera + faceMesh + mediaRecorder
  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480 },
          audio: true,
        });
        if (!mounted) return;
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;

        // quick start media recorder
        mediaRecorderRef.current = new MediaRecorder(stream, {
          mimeType: "video/webm; codecs=vp8,opus",
        });
        let chunks = [];
        mediaRecorderRef.current.ondataavailable = (e) => {
          if (e.data.size) chunks.push(e.data);
        };
        mediaRecorderRef.current.onstop = async () => {
          const blob = new Blob(chunks, { type: "video/webm" });
          chunks = [];
          await finishRecording(blob);
        };

        // start audio monitoring
        startAudioMonitoring(stream);

        // offscreen canvas for object detection
        offscreenCanvasRef.current = document.createElement("canvas");
        offscreenCanvasRef.current.width = 320;
        offscreenCanvasRef.current.height = 240;

        // face mesh
        const fm = new faceMesh.FaceMesh({
          locateFile: (f) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${f}`,
        });
        faceMeshRef.current = fm;
        fm.setOptions({
          maxNumFaces: 1,
          refineLandmarks: false,
          minDetectionConfidence: 0.6,
          minTrackingConfidence: 0.5,
        });

        let lastFaceProcess = 0;
        fm.onResults((results) => {
          const now = Date.now();
          if (now - lastFaceProcess < FACE_PROCESS_INTERVAL) return;
          lastFaceProcess = now;

          const faces = results.multiFaceLandmarks || [];
          if (faces.length === 0) {
            if (!noFaceTimer.current) noFaceTimer.current = now;
            else if (now - noFaceTimer.current > 10000) {
              logEvent("NO_FACE", now - noFaceTimer.current);
              noFaceTimer.current = now;
            }
          } else {
            noFaceTimer.current = null;
            // simple look-away detection
            const nose = faces[0][1];
            if (nose) {
              if (nose.x < 0.28 || nose.x > 0.72) {
                if (!lookAwayTimer.current) lookAwayTimer.current = now;
                else if (now - lookAwayTimer.current > 1000) {
                  logEvent("LOOK_AWAY", now - lookAwayTimer.current);
                  lookAwayTimer.current = now;
                }
              } else {
                lookAwayTimer.current = null;
              }
            }
          }
        });

        cameraRef.current = new Camera(videoRef.current, {
          onFrame: async () => {
            if (!faceMeshRef.current) return;
            await faceMeshRef.current.send({ image: videoRef.current });
          },
          width: 640,
          height: 480,
        });
        cameraRef.current.start();

        // load object model async
        loadObjectModel().catch(() => {});

        setLoading(false);
      } catch (err) {
        console.error("camera init error", err);
        toast.error("Unable to access camera/mic.");
        setLoading(false);
      }
    };
    init();

    return () => {
      mounted = false;
      try {
        cameraRef.current?.stop();
      } catch (e) {}
      try {
        streamRef.current?.getTracks()?.forEach((t) => t.stop());
      } catch (e) {}
      try {
        audioContextRef.current?.close();
      } catch (e) {}
      faceMeshRef.current = null;
      objectModelRef.current = null;
      setLoading(false);
    };
  }, [loadObjectModel, startAudioMonitoring, logEvent]);

  // object detection loop
  useEffect(() => {
    let rafId = null;
    const loop = async () => {
      try {
        const now = Date.now();
        if (
          objectModelRef.current &&
          videoRef.current &&
          videoRef.current.readyState >= 2 &&
          now - lastObjectDetect.current > OBJECT_PROCESS_INTERVAL
        ) {
          lastObjectDetect.current = now;
          const c = offscreenCanvasRef.current;
          const ctx = c.getContext("2d");
          ctx.drawImage(videoRef.current, 0, 0, c.width, c.height);
          const predictions = await objectModelRef.current.detect(c);
          const persons = predictions.filter(
            (p) => p.class === "person" && p.score > 0.6
          );
          if (persons.length > 1) logEvent("MULTIPLE_FACES");
          if (persons.length === 0) {
            const t = Date.now();
            if (!noFaceTimer.current) noFaceTimer.current = t;
            else if (t - noFaceTimer.current > 10000) {
              logEvent("NO_FACE", t - noFaceTimer.current);
              noFaceTimer.current = t;
            }
          }
          predictions.forEach((pred) => {
            const cls = pred.class;
            if (
              pred.score > 0.65 &&
              ["cell phone", "book", "laptop"].includes(cls)
            ) {
              logEvent(
                cls.toUpperCase().replace(" ", "_") + "_DETECTED"
              );
            }
          });
        }
      } catch (e) {
        console.warn("object detect err", e);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [logEvent]);

  // auto-start recording when camera is ready
  useEffect(() => {
    if (
      !loading &&
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "inactive"
    ) {
      setTimeout(() => {
        try {
          mediaRecorderRef.current.start();
          setRecording(true);
          logEvent("RECORDING_STARTED");
        } catch (e) {
          console.warn("rec start", e);
        }
      }, 700);
    }
  }, [loading, logEvent]);

  const stopRecording = useCallback(() => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      logEvent("RECORDING_STOPPED");
    }
  }, [logEvent]);

  const finishRecording = async (blob) => {
    setSubmitting(true);
    try {
      const file = new File([blob], "interview_recording.webm", {
        type: "video/webm",
      });
      const form = new FormData();
      form.append("video", file);
      form.append("candidateId", id);
      form.append("events", JSON.stringify(eventsRef.current));
      form.append(
        "deductions",
        Math.max(0, eventsRef.current.length - 2)
      );
      await uploadVideo(form);
      toast.success("Interview uploaded");
      navigate("/candidate/end-interview");
    } catch (e) {
      console.error(e);
      toast.error("Upload failed");
    } finally {
      setSubmitting(false);
    }
  };

  // manual UI controls
  const handleManualStart = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "inactive"
    ) {
      try {
        mediaRecorderRef.current.start();
        setRecording(true);
        logEvent("RECORDING_STARTED_MANUAL");
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleEndClick = () => stopRecording();

  const formatTime = (d) => new Date(d).toLocaleTimeString();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-900 text-white p-4">
      <LoadingOverlay
        visible={loading && !submitting}
        text="Preparing interview..."
      />
      <LoadingOverlay visible={submitting} text="Submitting..." />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gray-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-semibold">Candidate Interview</h2>
            <div className="flex items-center gap-2">
              <div
                className={`px-2 py-1 rounded text-sm ${
                  objectActive ? "bg-green-700" : "bg-yellow-700"
                }`}
              >
                {objectActive ? "Object: Active" : "Object: Loading"}
              </div>
              <div
                className={`px-2 py-1 rounded text-sm ${
                  recording ? "bg-red-700" : "bg-gray-700"
                }`}
              >
                {recording ? "Recording" : "Idle"}
              </div>
            </div>
          </div>

          <div className="w-full bg-black rounded-xl overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-[360px] object-cover bg-black"
              playsInline
              autoPlay
              muted
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            {recording ? (
              <button
                onClick={handleEndClick}
                className="px-4 py-2 bg-red-600 rounded-full font-medium"
              >
                End Interview
              </button>
            ) : (
              <button
                onClick={handleManualStart}
                disabled={loading}
                className="px-4 py-2 bg-emerald-500 rounded-full font-medium"
              >
                Start Recording
              </button>
            )}

            <button
              onClick={() => {
                setEvents([]);
                eventsRef.current = [];
              }}
              className="px-4 py-2 bg-gray-700 rounded-full"
            >
              Clear Events
            </button>
          </div>
        </div>

        <aside className="bg-gray-800 rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-semibold mb-3">Event Log</h3>
          <div className="h-64 overflow-auto mb-3">
            <ul className="space-y-2 text-sm">
              {events.length === 0 && (
                <li className="text-gray-400">No events yet</li>
              )}
              {events.map((ev, i) => (
                <li
                  key={i}
                  className="bg-gray-900 p-2 rounded flex justify-between items-center"
                >
                  <div>
                    <div className="text-xs text-gray-400">
                      {formatTime(ev.timestamp)}
                    </div>
                    <div className="font-medium">{ev.type}</div>
                  </div>
                  {ev.durationMs > 0 && (
                    <div className="text-xs text-orange-400">
                      {Math.round(ev.durationMs / 1000)}s
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm text-gray-300">
            <div>
              Face Detection:{" "}
              <span className="text-green-300">Active</span>
            </div>
            <div>
              Audio Monitoring:{" "}
              <span className="text-green-300">Active</span>
            </div>
            <div>
              Object Detection:{" "}
              <span
                className={objectActive ? "text-green-300" : "text-yellow-300"}
              >
                {objectActive ? "Active" : "Loading"}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
