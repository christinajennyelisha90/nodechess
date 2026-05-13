const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  username:String,

  password:String,

  trophies:{
    type:Number,
    default:0
  },

  wins:{
    type:Number,
    default:0
  },

  losses:{
    type:Number,
    default:0
  },

  matches:{
    type:Number,
    default:0
  }

});

module.exports = mongoose.model(
  "User",
  userSchema
);