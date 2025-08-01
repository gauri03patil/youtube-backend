const { getGridFSBucket } = require('../Connection/conn');
const Video = require('../Models/video');
const { Readable } = require('stream');

exports.uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const ext = req.file.originalname.split('.').pop();
  const filename = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${ext}`;

  const readableStream = Readable.from(req.file.buffer);
  const bucket = getGridFSBucket();

  const uploadStream = bucket.openUploadStream(filename, {
    contentType: req.file.mimetype,
  });

  readableStream.pipe(uploadStream)
    .on('error', err => {
      res.status(500).json({ error: 'Upload failed', details: err.message });
    })
    .on('finish', file => {
      const fileUrl = `http://localhost:4000/api/get-file/${filename}`;
      res.status(201).json({
        success: true,
        filename: filename,
        url: fileUrl,
      });
    });
};

// ✅ Stream video by filename
exports.streamVideo = async (req, res) => {
  const bucket = getGridFSBucket();

  const fileCursor = bucket.find({ filename: req.params.filename });
  const files = await fileCursor.toArray();

  if (!files || files.length === 0) {
    return res.status(404).json({ error: 'File not found' });
  }

  const file = files[0];

  res.set('Content-Type', file.contentType);
  const downloadStream = bucket.openDownloadStreamByName(req.params.filename);
  downloadStream.pipe(res);
};


exports.uploadVideo = async (req,res)=>{
    try{
        const { title, description, videoLink, videoType,thumbnail }  = req.body;
        const videoupload = new Video({
            user: req.user._id,
            title,
            description,
            videoLink,
            videoType,
            thumbnail
        })
        await videoupload.save();
        console.log("Saved Video");

        res.status(201).json({ sucess: "true", videoupload });


    }catch (error){
        res.status(500).json({ error: 'Server error' });
    }
}


exports.getAllVideo = async(req,res)=>{
    try{
        const videos = await Video.find().populate('user','channelName profilePic userName createdAt');
        res.status(201).json({ sucess: "true", "videos": videos });
    }catch (error){
        res.status(500).json({ error: 'Server error' });
    }
}

exports.getVideoById = async (req,res)=>{
    try{
        let {id} = req.params;
        const video = await Video.findById(id).populate('user','channelName profilePic userName createdAt');
        res.status(201).json({ sucess: "true", "video": video });
    }catch (error){
        res.status(500).json({ error: 'Server error' });
    }
}

exports.getAllVideoByUserID = async(req,res)=>{
    try{
        let {userId} = req.params;
        const video = await Video.find({user:userId}).populate('user','channelName profilePic userName createdAt about');
        res.status(201).json({ sucess: "true", "video": video });

    }catch (error){
        res.status(500).json({ error: 'Server error' });
    }
}
