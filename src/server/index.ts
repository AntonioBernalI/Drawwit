import express from "express";
import { createServer, getServerPort } from "@devvit/web/server";
import internalRouter from "./internal";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());

app.use("/internal",internalRouter);

const server = createServer(app);
server.on("error", (err) => console.error(`server error; ${err.stack}`));
server.listen(getServerPort());

