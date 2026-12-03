require("dotenv").config();
const mongoose = require("mongoose");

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

const players = [
  { name: "Dylan Stewart", number: 6, position: "Defensive End", height: "6'5\"", weight: 250, year: "Junior", hometown: "Washington, D.C.", image: "DylanStewart.webp" },
  { name: "Lenorris Sellers", number: 16, position: "Quarterback", height: "6'3\"", weight: 210, year: "Senior", hometown: "Florence, SC", image: "LenorrisSellers.webp" },
  { name: "Nyck Harbor", number: 8, position: "Wide Receiver", height: "6'5\"", weight: 239, year: "Senior", hometown: "Washington, D.C.", image: "NyckHarbor.webp" },
  { name: "Isaiah Augustave", number: 4, position: "Running Back", height: "6'0\"", weight: 215, year: "Junior", hometown: "Washington, D.C.", image: "IsaiahAugustave.webp" },
  { name: "Mazeo Bennett Jr.", number: 3, position: "Wide Receiver", height: "5'10\"", weight: 200, year: "Junior", hometown: "Greenville, SC", image: "MazeoBennett.webp" },
  { name: "Judge Collier", number: 8, position: "Defensive Back", height: "6'0\"", weight: 208, year: "Junior", hometown: "Rock Hill, SC", image: "JudgeCollier.webp" },
  { name: "Gerald Kilgore", number: 1, position: "Safety", height: "6'0\"", weight: 208, year: "Redshirt Senior", hometown: "Eatonton, GA", image: "GeraldKilgore.webp" },
  { name: "Josiah Thompson", number: 74, position: "Offensive Tackle", height: "6'7\"", weight: 305, year: "Junior", hometown: "Dillon, SC", image: "JosiahThompson.webp" },
];

async function addPlayers() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to mongodb...");
  const result = await Player.insertMany(players);
  console.log("Added " + result.length + " players");
  await mongoose.disconnect();
}

addPlayers();