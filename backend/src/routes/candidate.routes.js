// routes/candidate.js
const express = require('express');
const router = express.Router();
const {
    createCandidate,
    uploadInterviewVideo,
    getCompletedCandidates,
    getOngoingCandidates
} = require('../controllers/candidate.controller');
const {upload} = require("../middlewares/multer");

router.post('/create', createCandidate);
router.post('/upload-video', upload.single('video'), uploadInterviewVideo);
router.get('/completed', getCompletedCandidates);
router.get('/ongoing', getOngoingCandidates);

module.exports = router;