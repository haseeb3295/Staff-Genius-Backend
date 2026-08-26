require("dotenv").config();

import express from "express";
import mongoose from "mongoose";
import http from "http";
import path from "path";
import { routes } from "./route";

const bodyParser = require("body-parser");
const cors = require("cors");

export const app = express();
const server = http.createServer(app);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(bodyParser.json({ limit: "50mb" }));
app.use(  cors({ origin: "*"})); // allows requests from any origin, NEED TO BE RESTRICTED IN PRODUCTION


app.use((req, res, next) => {
  // Root status page is HTML; keep JSON only for API routes
  if (req.path !== "/") {
    res.setHeader("Content-Type", "application/json");
  }
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization, x-access-token"
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,PUT, POST, PATCH, DELETE, OPTIONS"
  );
  next();
});

app.get("/", (_req, res) => {
  res.type("html").sendFile(path.join(__dirname, "..", "public", "index.html"));
});

const port = process.env.PORT || 3000;
export const TOKEN_KEY = process.env.TOKEN_KEY;
routes(app);

const url = process.env.MONGODB_URI as string;

mongoose
  .connect(url)
  .then(() => {
    console.log("Connected to database!");
  })
  .catch((error) => {
    console.log("Connection failed!:", error);
  });
server.listen(port, () => {
  console.log(`Express server listening ${port}`);
});
