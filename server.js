import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Fichier de stockage
const dataFilePath = path.resolve("./attendance.json");

// Fonction pour lire les présences depuis le fichier
const readAttendance = () => {
  try {
    if (!fs.existsSync(dataFilePath)) {
      fs.writeFileSync(dataFilePath, JSON.stringify({}));
    }
    const raw = fs.readFileSync(dataFilePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Erreur lecture attendance.json :", err);
    return {};
  }
};

// Fonction pour écrire les présences dans le fichier
const writeAttendance = (data) => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Erreur écriture attendance.json :", err);
  }
};

// Route pour récupérer les présences
app.get("/attendance", (req, res) => {
  const attendance = readAttendance();
  res.json(attendance);
});

// Route pour sauvegarder les présences
app.post("/attendance", (req, res) => {
  const data = req.body;
  writeAttendance(data);
  res.json({ message: "Présences sauvegardées !" });
});

// Route racine (optionnel, pour tester)
app.get("/", (req, res) => {
  res.send("✅ Serveur de présence en marche !");
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
});