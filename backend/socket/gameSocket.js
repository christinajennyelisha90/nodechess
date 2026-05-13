const { Chess } = require("chess.js");

const { v4: uuidv4 } = require("uuid");


// ================= DATA =================

const waitingPlayers = [];

const activeGames = {};


// ================= SOCKET =================

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("Player connected");



    // ================= FIND MATCH =================

    socket.on("findMatch", ({ username }) => {

      waitingPlayers.push({

        socket,
        username

      });

      console.log(username + " searching match");



      // jika ada 2 player
      if(waitingPlayers.length >= 2){

        const player1 = waitingPlayers.shift();

        const player2 = waitingPlayers.shift();

        const room = uuidv4();



        // join room
        player1.socket.join(room);

        player2.socket.join(room);



        // buat game
        activeGames[room] = {

          chess:new Chess(),

          white:player1.username,

          black:player2.username,

          whiteTime:600,

          blackTime:600,

          turn:"w"

        };



        // start timer
        startTimer(room, io);



        // kirim match found
        player1.socket.emit("matchFound", {

          room,

          color:"white",

          opponent:player2.username

        });



        player2.socket.emit("matchFound", {

          room,

          color:"black",

          opponent:player1.username

        });



        console.log("Match created:", room);

      }

    });




    // ================= JOIN GAME =================

    socket.on("joinGame", ({ room }) => {

      const game = activeGames[room];

      if(!game) return;



      socket.join(room);



      io.to(room).emit("updateBoard", {

        fen:game.chess.fen()

      });

    });





    // ================= MOVE =================

    socket.on("move", ({ room, move }) => {

      const game = activeGames[room];

      if(!game) return;



      try{

        const result = game.chess.move(move);

        if(result === null) return;



        game.turn = game.chess.turn();



        io.to(room).emit("updateBoard", {

          fen:game.chess.fen(),

          move

        });



        // CHECKMATE
        if(game.chess.isCheckmate()){

          io.to(room).emit("gameOver", {

            winner:
              game.turn === "w"
              ? game.black
              : game.white

          });

        }



        // DRAW
        if(game.chess.isDraw()){

          io.to(room).emit("draw");

        }



      }catch(err){

        console.log(err);

      }

    });





    // ================= DISCONNECT =================

    socket.on("disconnect", () => {

      console.log("Player disconnected");

    });

  });

};





// ================= TIMER =================

function startTimer(room, io){

  const game = activeGames[room];



  const interval = setInterval(() => {

    if(!game){

      clearInterval(interval);

      return;

    }



    // white turn
    if(game.turn === "w"){

      game.whiteTime--;

    }

    // black turn
    else{

      game.blackTime--;

    }



    io.to(room).emit("timer", {

      whiteTime:game.whiteTime,

      blackTime:game.blackTime

    });



    // white timeout
    if(game.whiteTime <= 0){

      io.to(room).emit("timeout", {

        loser:game.white

      });

      clearInterval(interval);

    }



    // black timeout
    if(game.blackTime <= 0){

      io.to(room).emit("timeout", {

        loser:game.black

      });

      clearInterval(interval);

    }



  },1000);

}