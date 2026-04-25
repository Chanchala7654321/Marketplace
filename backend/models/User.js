
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  phoneNumber: {
    type: String,
    required: true
  },

  password: {
    type: String,
    required: true
  }, // This will be hashed!

  createdAt: {
    type: Date,
    default: Date.now
  }

},

  {
    timestamps: true,     // createdAt और updatedAt अपने आप जुड़ेंगे
    versionKey: false     // __v field हट जाएगी
  }


);

module.exports = mongoose.model('User', userSchema);