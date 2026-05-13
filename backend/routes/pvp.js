const express = require("express");

const router = express.Router();

const User = require("../models/User");

const Invite = require("../models/Invite");



// ================= AVAILABLE PLAYERS =================

router.get("/players/:username", async(req,res)=>{

  const currentUser =
    req.params.username;

  // ambil SEMUA USER selain diri sendiri
  const players = await User.find({

    username:{
      $ne:currentUser
    }

  });

  res.json(players);

});



// ================= SEND INVITE =================

router.post("/invite", async(req,res)=>{

  const { from, to } = req.body;

  // cek user ada atau tidak
  const user = await User.findOne({
    username:to
  });

  if(!user){

    return res.status(404).json({
      msg:"User tidak ditemukan"
    });

  }

  await Invite.create({

    from,
    to

  });

  res.json({

    msg:"Invite sent"

  });

});



// ================= PENDING =================

router.get("/pending/:username", async(req,res)=>{

  const invites = await Invite.find({

    to:req.params.username

  });

  res.json(invites);

});



module.exports = router;
// ================= DELETE INVITE =================

router.delete("/invite", async (req,res)=>{

try{

const { from, to } = req.body;

await Invite.deleteOne({

from,
to

});

res.json({

msg:"Invite deleted"

});

}

catch(err){

res.status(500).json({

msg:"Server Error"

});

}

});