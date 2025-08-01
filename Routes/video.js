const express = require('express');
const router = express.Router();
const videoController = require('../Controllers/video');
const auth = require('../middleware/authentication');
const { storage } = require('../Connection/conn');
const multer = require('multer');

const upload = multer({ storage });

router.post('/video',auth,videoController.uploadVideo);
router.get('/allVideo',videoController.getAllVideo);
router.get('/getVideoById/:id',videoController.getVideoById);
router.get('/:userId/channel',videoController.getAllVideoByUserID);
router.post('/upload', upload.single('file'), videoController.uploadFile);
router.get('/get-file/:filename', videoController.streamVideo);


module.exports = router;