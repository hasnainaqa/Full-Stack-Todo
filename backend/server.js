import express from "express";
import mongoose from "mongoose";
import todos from "./routes/todos.js";
import users from "./routes/users.js";
import cors from "cors";

const app = express();

const port = 8000;

mongoose.connect("mongodb://127.0.0.1:27017/todoApp");

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/todos", todos);
app.use("/api/users", users);

app.listen(port, console.log(`App is listening on ${port}`));
