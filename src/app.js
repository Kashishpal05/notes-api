const express = require("express");
const app = express();
const noteRoutes = require("./routes/note.routes.js")


app.use(express.json());

app.use("/notes", noteRoutes);


module.exports = app;