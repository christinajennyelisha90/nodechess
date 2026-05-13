const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors:{
    origin:"*"
  }
});


// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());


// ================= FRONTEND =================

app.use(
  express.static(
    path.join(__dirname, "../frontend")
  )
);



// ================= HOME =================

app.get("/", (req,res) => {

  res.sendFile(
    path.join(__dirname, "../frontend/login.html")
  );

});



// ================= DATABASE =================

mongoose.connect(
  "mongodb://127.0.0.1:27017/nodechess"
)

.then(() => {

  console.log("MongoDB Connected");

})

.catch(err => {

  console.log(err);

});



// ================= ROUTES =================

// AUTH
app.use(
  "/api/auth",
  require("./routes/auth")
);


// PVP
app.use(
  "/api/pvp",
  require("./routes/pvp")
);




// ================= SOCKET =================

require("./socket/gameSocket")(io);




// ================= SERVER =================

server.listen(5000, "0.0.0.0", () => {

  console.log(
    "Server running on port 5000"
  );

});