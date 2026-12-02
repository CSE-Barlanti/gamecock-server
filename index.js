const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cors());

const multer = require("multer");
const Joi = require("joi");
const mongoose = require("mongoose");
require("dotenv").config();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/images/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

let players = [
    {
        "_id": 1,
        "name": "Dylan Stewart",
        "number": 6,
        "position": "Defensive End",
        "height": "6'5\"",
        "weight": 250,
        "year": "Junior",
        "hometown": "Washington, D.C.",
        "image": "DylanStewart.webp"
    },
    {
        "_id": 2,
        "name": "Lenorris Sellers",
        "number": 16,
        "position": "Quarterback",
        "height": "6'3\"",
        "weight": 210,
        "year": "Senior",
        "hometown": "Florence, SC",
        "image": "LenorrisSellers.webp"
    },
    {
        "_id": 3,
        "name": "Nyck Harbor",
        "number": 8,
        "position": "Wide Receiver",
        "height": "6'5\"",
        "weight": 239,
        "year": "Senior",
        "hometown": "Washington, D.C.",
        "image": "NyckHarbor.webp"
    },
    {
        "_id": 4,
        "name": "Isaiah Augustave",
        "number": 4,
        "position": "Running Back",
        "height": "6'0\"",
        "weight": 215,
        "year": "Junior",
        "hometown": "Washington, D.C.",
        "image": "IsaiahAugustave.webp"
    },
    {
        "_id": 5,
        "name": "Mazeo Bennett Jr.",
        "number": 3,
        "position": "Wide Receiver",
        "height": "5'10\"",
        "weight": 200,
        "year": "Junior",
        "hometown": "Greenville, SC",
        "image": "MazeoBennett.webp"
    },
    {
        "_id": 6,
        "name": "Judge Collier",
        "number": 8,
        "position": "Defensive Back",
        "height": "6'0\"",
        "weight": 208,
        "year": "Junior",
        "hometown": "Rock Hill, SC",
        "image": "JudgeCollier.webp"
    },
    {
        "_id": 7,
        "name": "Gerald Kilgore",
        "number": 1,
        "position": "Safety",
        "height": "6'0\"",
        "weight": 208,
        "year": "Redshirt Senior",
        "hometown": "Eatonton, GA",
        "image": "GeraldKilgore.webp"
    },
    {
        "_id": 8,
        "name": "Josiah Thompson",
        "number": 74,
        "position": "Offensive Tackle",
        "height": "6'7\"",
        "weight": 305,
        "year": "Junior",
        "hometown": "Dillon, SC",
        "image": "JosiahThompson.webp"
    }
];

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

app.get("/api/players", (req, res) => {
    res.send(players);
});

app.post("/api/players", upload.single("img"), (req, res) => {
  const result = validatePlayer(req.body);

  if (result.error) {
    res.status(400).send(result.error.details[0].message);
    return;
  }

  const player = {
    _id: Date.now(),
    name: req.body.name,
    number: req.body.number,
    position: req.body.position,
    height: req.body.height,
    weight: req.body.weight,
    year: req.body.year,
    hometown: req.body.hometown,
  };

  if (req.file) {
    player.image = req.file.filename;
  }

  players.push(player);
  res.status(200).send(player);
});

app.put("/api/players/:id", upload.single("img"), (req, res) => {
    const player = players.find((p) => p._id === parseInt(req.params.id));

    if(!player){
        res.status(404).send("Player with that id was not found");
        return;
    }

    const result = validatePlayer(req.body);
    if(result.error){
        res.status(400).send(result.error.details[0].message);
        return;
    }

    player.name = req.body.name;
    player.number = req.body.number;
    player.position = req.body.position;
    player.height = req.body.height;
    player.weight = req.body.weight;
    player.year = req.body.year;
    player.hometown = req.body.hometown;

    if(req.file){
        player.image = req.file.filename;
    }

    res.status(200).send(player);
});

app.delete("/api/players/:id", (req, res) => {
    const player = players.find((p) => p._id === parseInt(req.params.id));

    if(!player){
        res.status(404).send("Player with that id was not found");
        return;
    }

    const index = players.indexOf(player);
    players.splice(index, 1);

    res.status(200).send(player);
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log("Server is up and running on port " + port);
});





