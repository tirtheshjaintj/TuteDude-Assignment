````markdown
# Focus & Object Detection in Video Interviews

> **Project:** Focus & Object Detection in Video Interviews (Tutedude SDE Assignment)

---

## 🎯 Objective

Build a video proctoring system that:
- Detects whether a candidate is focused during an online interview.
- Flags if unauthorized items (phone, books, notes, extra devices) appear in the video.

---

## 🚀 Live Demo & Deliverables
- **Live deployed link:** [https://tute-dude-assignment-glbn.vercel.app/](https://tute-dude-assignment-glbn.vercel.app/)
- **Demo video (2–3 mins):** [Watch here](https://drive.google.com/file/d/1Hjln_cgl03RafSAOcbQ-2w0eHNix7ORQ/view?usp=sharing)
- **Sample Proctoring Report:** `reports/sample_report.csv`
- **Admin Login Details:**
  - Email: `admin@gmail.com`
  - Password: `guest@123`

---

## ✅ Requirements

### 1. Frontend (Interview Screen)
- Simple web page where the interviewer can see the candidate’s video.
- Candidate’s video should be recorded/stored.
- Real-time detection of focus & suspicious events (e.g., “User looking away”, “Phone detected”).

### 2. Focus Detection Logic
- Use CV libraries (OpenCV, MediaPipe, TensorFlow.js, etc.).
- Detect if candidate is not looking at the screen for **>5 sec**.
- Detect if no face is present for **>10 sec**.
- Detect multiple faces in the frame (if possible).
- Log all events with timestamps.

### 3. Item/Note Detection
- Use object detection (YOLO / TF.js) to identify:
  - Mobile phone
  - Books / paper notes
  - Extra electronic devices
- Flag and log these events in real time.

### 4. Backend (Optional but Preferred)
- Store logs in a database (MongoDB / MySQL / Firebase).
- Provide API to fetch focus + item detection reports.

### 5. Reporting
Generate a Proctoring Report with:
- Candidate Name
- Interview Duration
- Number of times focus lost
- Suspicious events (multiple faces, absence, phone/notes detected)
- Final Integrity Score = `100 – deductions`

---

## 📦 Deliverables
- GitHub Repository with README (setup instructions)
- Live deployed link
- Demo video (2–3 mins)
- Sample Proctoring Report (PDF/CSV)

---

## 📝 Evaluation Criteria
- **Functionality:** 35%
- **Code Quality & Documentation:** 20%
- **UI/UX Simplicity:** 15%
- **Accuracy (Focus + Object Detection):** 20%
- **Bonus Points:** 10%

### 🎁 Bonus Points
- Eye closure/drowsiness detection
- Real-time alerts for the interviewer
- Audio detection (background voices)

---

## 📌 Submission Guidelines
- **Deadline:** 9 pm, 19th September 2025
- **Submit here:** [Google Form](https://forms.gle/6z9titKchv4TFM2i7)
- **Required:**
  - GitHub repo link
  - Demo video link
  - Deployed link
  - Sample Proctoring Report
  - README with installation & usage steps

---

## 🧑‍💻 Tech Stack
- **Frontend:** React, MediaPipe, TensorFlow.js, Tailwind CSS
- **Computer Vision Models:** MediaPipe Face Mesh, TFJS coco-ssd / YOLO, OpenCV.js
- **Backend (optional):** Node.js + Express
- **Database (optional):** MongoDB / Firebase / MySQL
- **Reporting:** jsPDF / CSV generation

---

## 🔧 Setup & Run (Local)

### Frontend
```bash
cd frontend
npm install
npm run dev
````

Open `http://localhost:5173` (Vite) or `http://localhost:3000`.

### Backend (Optional)

```bash
cd backend
npm install
npm run dev
```

Open `http://localhost:5000/api`.

---

## 📊 Proctoring Report

* Candidate Name
* Interview Start/End (duration)
* Focus Lost Events
* Suspicious Events
* Final Integrity Score


---

## 📩 Contact

Maintainer: **TIrthesh Jain**
Email: `tirtheshjaintj@gmail.com`

```
```
