const express = require("express");
const app = express();
app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date() });
});
app.post("/api/activities", (req, res) => {
    console.log("Nouvelle activité ajoutée");
    res.status(201).json({ message: "Activité créée" });
});
app.listen(3000, () => console.log("VitalSync API on :3000"));