# 🎥 YouTube Clone - Backend

This is the backend of the YouTube Clone project. It provides REST APIs for video upload, streaming, comments, and user management using Node.js, Express, and MongoDB with GridFS.

## 🚀 Features

- Upload videos to MongoDB GridFS
- Stream videos efficiently by ID
- Add and fetch comments per video
- User profile picture and data support
- Session-based login/logout flow

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- GridFS (video storage)
- Multer (file uploads)
- Cookie Parser / CORS

## Project Structure

```
youtube-backend/
|
├── Connection/
│   └── conn.js
├── Controllers/
│   ├── video.js
│   ├── user.js
│   └── comment.js
├── Models/
│   ├── video.js
│   ├── user.js
│   └── comment.js
├── Routes/
│   ├── videoRoute.js
│   ├── userRoute.js
│   └── commentRoute.js
├── app.js
├── .env
├── package.json
├── package-lock.json
└── README.md
```

## 📦 Installation & To Start Application

```bash
cd backend
npm install
node app.js
```

## 📡 API Overview

### Videos

- **GET** `/api/allVideo`  
  → List all uploaded videos with user details

- **GET** `/api/getVideoById/:id`  
  → Get a single video by ID (with user info)

- **GET** `/api/:userId/channel`  
  → Get all videos uploaded by a specific user

- **POST** `/api/video`  
  → Upload video metadata (auth required)

- **POST** `/api/upload`  
  → Upload video file (GridFS, `multipart/form-data`)

- **GET** `/api/get-file/:filename`  
  → Stream video by filename

---

### Comments

- **POST** `/api/comment`  
  → Add a comment to a video (auth required)  
  **Body:** `{ video: <videoId>, message: <string> }`

- **GET** `/api/comment/:videoId`  
  → Get all comments for a specific video  
  ✅ Returns user details: `userName`, `profilePic`, `channelName`

### Users

- **POST** `/api/signUp`  
  → Register a new user  

- **POST** `/api/login`  
  → Login a new user  

- **POST** `/api/logout`  
  → Logout a new user  

