const User = require("../models/User");
const Game = require("../models/Game");
const bcrypt = require("bcryptjs");


// ================= REGISTER =================
exports.register = async (req, res) => {

  try{

    const { username, password } = req.body;

    let user = await User.findOne({ username });

    if(user){
      return res.status(400).json({
        msg: "User sudah ada"
      });
    }

    // HASH PASSWORD
    const hashed = await bcrypt.hash(password, 10);

    // USER BARU
    user = new User({
      username,
      password: hashed,

      // 🔥 AWAL SEMUA 0
      trophies: 0,
      wins: 0,
      losses: 0,
      totalMatches: 0
    });

    await user.save();

    res.json({
      msg: "Registrasi berhasil"
    });

  }catch(err){

    res.status(500).json({
      msg: err.message
    });

  }

};



// ================= LOGIN =================
exports.login = async (req, res) => {

  try{

    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if(!user){
      return res.status(400).json({
        msg: "User tidak ditemukan"
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if(!match){
      return res.status(400).json({
        msg: "Password salah"
      });
    }

    res.json({
      msg: "Login berhasil"
    });

  }catch(err){

    res.status(500).json({
      msg: err.message
    });

  }

};



// ================= PROFILE DINAMIS =================
exports.getProfile = async (req, res) => {

  try{

    const username = req.params.username;

    const user = await User.findOne({ username });

    const games = await Game.find({ username });

    // HITUNG
    const wins = games.filter(g => g.result === "Win").length;

    const losses = games.filter(g => g.result === "Loss").length;

    const totalMatches = games.length;

    // 🔥 TROPHY DINAMIS
    // menang +25
    // kalah -10

    let trophies = 0;

    trophies += wins * 25;
    trophies -= losses * 10;

    // biar tidak minus
    if(trophies < 0){
      trophies = 0;
    }

    // UPDATE DATABASE
    user.wins = wins;
    user.losses = losses;
    user.totalMatches = totalMatches;
    user.trophies = trophies;

    await user.save();

    res.json({
      user,
      games: games.reverse()
    });

  }catch(err){

    res.status(500).json({
      msg: err.message
    });

  }

};




// ================= PLAY MATCH =================
exports.playMatch = async (req, res) => {

  try{

    const username = req.params.username;

    const result = req.params.result;

    // opponent random sementara
    const opponents = [
      "Magnus",
      "Hikaru",
      "GrandMaster",
      "KnightX",
      "QueenStar"
    ];

    const randomOpponent =
      opponents[Math.floor(Math.random() * opponents.length)];

    // simpan game
    await Game.create({
      username,
      opponent: randomOpponent,
      result
    });

    res.json({
      msg: "Match selesai"
    });

  }catch(err){

    res.status(500).json({
      msg: err.message
    });

  }

};