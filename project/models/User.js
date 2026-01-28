import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';





// models/User.js

const mongoose = require('mongoose');

// Define a schema for the User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true
  }
}, { timestamps: true });

// Export the User model
module.exports = mongoose.model('User', userSchema);
