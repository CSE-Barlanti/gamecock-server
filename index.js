require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const mongoose = require("mongoose");
const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/images/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("connected to mongodb");
  })
  .catch((error) => {
    console.log("couldn't connect to mongodb", error);
  });

const playerSchema = new mongoose.Schema({
  name: String,
  number: Number,
  position: String,
  height: String,
  weight: Number,
  year: String,
  hometown: String,
  image: String,
});

const Player = mongoose.model("Player", playerSchema);

app.get("/api/players", async (req, res) => {
  const players = await Player.find();
  res.send(players);
});

app.get("/api/players/:id", async (req, res) => {
  const player = await Player.findById(req.params.id);
  res.send(player);
});

app.post("/api/players", upload.single("img"), async (req, res) => {
  const result = validatePlayer(req.body);

  if (result.error) {
    console.log("Error in validation");
    res.status(400).send(result.error.details[0].message);
    return;
  }

  const player = new Player({
    name: req.body.name,
    number: req.body.number,
    position: req.body.position,
    height: req.body.height,
    weight: req.body.weight,
    year: req.body.year,
    hometown: req.body.hometown,
  });

  //adding an image
  if (req.file) {
    player.image = req.file.filename;
  }

  const newPlayer = await player.save();
  res.status(200).send(newPlayer);
});

app.put("/api/players/:id", upload.single("img"), async (req, res) => {
  const result = validatePlayer(req.body);

  if (result.error) {
    console.log("Error in validation");
    res.status(400).send(result.error.details[0].message);
    return;
  }

  const fieldsToUpdate = {
    name: req.body.name,
    number: req.body.number,
    position: req.body.position,
    height: req.body.height,
    weight: req.body.weight,
    year: req.body.year,
    hometown: req.body.hometown,
  };

  //adding an image
  if (req.file) {
    fieldsToUpdate.image = req.file.filename;
  }

  await Player.updateOne({ _id: req.params.id }, fieldsToUpdate);
  const player = await Player.findById(req.params.id);

  if (!player) {
    res.status(404).send("Player with that id was not found");
    return;
  }

  res.status(200).send(player);
});

app.delete("/api/players/:id", async (req, res) => {
  const player = await Player.findByIdAndDelete(req.params.id);

  if (!player) {
    res.status(404).send("Player with that id was not found");
    return;
  }

  res.status(200).send(player);
});

const validatePlayer = (player) => {
  const schema = Joi.object({
    _id: Joi.allow(""),
    name: Joi.string().min(3).required(),
    number: Joi.number().min(0).max(99).required(),
    position: Joi.string().min(3).required(),
    height: Joi.string().required(),
    weight: Joi.number().min(100).max(400).required(),
    year: Joi.string().required(),
    hometown: Joi.string().min(3).required(),
  });
  return schema.validate(player);
};

//listen for incoming requests
const port = process.env.PORT || 3001;
app.listen(port, "0.0.0.0", () => {
  console.log("Server is up and running on port " + port);
});