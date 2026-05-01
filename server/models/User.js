const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    unique: true, // Ensures no two users share the same email
  },
  password: {
    type: String,
    required: true,
  },
  location: { // Stored for personalized weather fetch
    latitude: Number,
    longitude: Number,
  },
  preferences: { // Filters for recommendations
    favoriteSeasons: [String], // e.g., ['Summer', 'Spring']
    avoidColors: [String],     // e.g., ['Neon', 'Brown']
    style: String,             // e.g., 'Casual', 'Formal', 'Sporty'
  },
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

UserSchema.pre('save', async function savePassword() {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
