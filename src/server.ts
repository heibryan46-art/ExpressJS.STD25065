import express from "express";
import { PORT } from "./config/env";
import etudiantRoutes from "./routes/etudiant.routes";

const app = express();

app.use(express.json());
app.use("/etudiants", etudiantRoutes);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});