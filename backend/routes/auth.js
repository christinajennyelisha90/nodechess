const express = require("express");

const router = express.Router();

const User = require("../models/User");



// ================= REGISTER =================

router.post("/register", async (req,res) => {

  try{

    const {

      username,
      password

    } = req.body;



    // cek user
    const exist = await User.findOne({

      username

    });

    if(exist){

      return res.json({

        success:false,
        msg:"Username already exists"

      });

    }



    // buat user
    const user = new User({

      username,
      password,

      trophies:0,
      wins:0,
      losses:0,
      matches:0

    });

    await user.save();



    res.json({

      success:true,
      msg:"Register success"

    });

  }

  catch(err){

    console.log(err);

    res.json({

      success:false,
      msg:"Server error"

    });

  }

});





// ================= LOGIN =================

router.post("/login", async (req,res) => {

  try{

    const {

      username,
      password

    } = req.body;



    const user = await User.findOne({

      username,
      password

    });



    if(!user){

      return res.json({

        success:false,
        msg:"Wrong username or password"

      });

    }



    res.json({

      success:true,
      user

    });

  }

  catch(err){

    console.log(err);

    res.json({

      success:false,
      msg:"Server error"

    });

  }

});



module.exports = router;