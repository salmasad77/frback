const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const userController = require("./controllers/userController");
const projectController = require("./controllers/projectController");
const skillController = require("./controllers/skillController");
const contactController = require("./controllers/contactController");

app.use("/api", userController);
app.use("/api", projectController);
app.use("/api", skillController);
app.use("/api", contactController);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
