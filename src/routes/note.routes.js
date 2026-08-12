const express = require("express");
const router = express.Router();
const noteController = require("../controllers/note.controller.js");

router.post("/create", noteController.createNote)
router.get("/all", noteController.getAllNotes)
router.get("/:id", noteController.getNoteByID)
router.put("/:id", noteController.updateNoteByID)
router.delete("/:id", noteController.deleteByID)


module.exports = router;