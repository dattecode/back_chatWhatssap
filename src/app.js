import express, { urlencoded } from "express";
import http from "http";
import morgan from "morgan";
import { initSocketServer } from "./utils/socketServer.js";
import cors from "cors";
import { authRouter, userRouter, chatRouter, messageRouter, groupRouter, groupMessageRouter} from "./routes/index.js"

const app = express();
const server = http.createServer(app);
initSocketServer(server)

//configure parse
app.use(express.json());
app.use(urlencoded({ extended: true }));

//configure static folder
app.use(express.static("uploads"));

// cors
app.use(cors())

//configure morgan
app.use(morgan("dev"));

//configure Routes
app.use("/api", authRouter)
app.use("/api", userRouter)
app.use("/api", chatRouter)
app.use("/api", messageRouter)
app.use("/api", groupRouter)
app.use("/api", groupMessageRouter)

export { server };
 