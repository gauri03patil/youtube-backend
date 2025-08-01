const mongoose = require('mongoose');
const { GridFSBucket } = require('mongodb');
const path = require('path');
const crypto = require('crypto');

const mongoURI = 'mongodb://localhost:27017/youtubeBackend';

// ✅ 1. Connect to MongoDB for both models and GridFS
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.once('open', () => {
  console.log('MongoDB connected (for models & GridFS)');
});

// ✅ 2. Helper to get GridFSBucket instance
function getGridFSBucket() {
  if (!db || !db.db) {
    throw new Error('MongoDB connection not initialized');
  }
  return new GridFSBucket(db.db, { bucketName: 'uploads' });
}

// ✅ 3. Export connection and helper
module.exports = {
  db,
  getGridFSBucket,
};
