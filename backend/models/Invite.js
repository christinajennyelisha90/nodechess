const mongoose = require("mongoose");

const inviteSchema = new mongoose.Schema({

  from:{
    type:String,
    required:true
  },

  to:{
    type:String,
    required:true
  },

  status:{
    type:String,
    default:"pending"
  },

  createdAt:{
    type:Date,
    default:Date.now
  }

});

module.exports = mongoose.model(
  "Invite",
  inviteSchema
);