import mongoose from "mongoose";
import { server } from "./app.js";
import {
  PORT_SERVER,
  IP_SERVER,
  DB_USER,
  DB_PASSWORD,
  DB_MOST,
} from "./constans.js";
import { io } from "./utils/index.js";

const mongoBdUrl = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_MOST}/?retryWrites=true&w=majority&appName=chatap`;

const conectarDB = async () => {
  try {
    await mongoose.connect(mongoBdUrl);
    console.log("Conectado a la base de datos");
  } catch (error) {
    console.error("Error de conexión a la base de datos:", error);
  }
};

conectarDB()
  .then(() => {
    server.listen(PORT_SERVER, () => {
      console.log(`Server running`);
      console.log(`http://${IP_SERVER}:${PORT_SERVER}`);

      io.sockets.on("connection", (socket) => {
        console.log("Client connected");

        socket.on("disconnect", () => {
          console.log("Client disconnected");
        });

        socket.on("subscribe", (room) => {
          socket.join(room);
        });

        socket.on("unsubscribe", (room) => {
          socket.leave(room);
        });
      });
    });
  })
  .catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
  });
