const noteModel = require("../models/note.model");


async function createNote(req,res) {

    console.log(req.body)
    const { title, description} = req.body;

    const note = await noteModel.create({ title, description });
   res.status(201).json({
     message: "Note created successfully",
     note: note 
    });

}

async function getAllNotes(req, res) {
    const notes = await noteModel.find();
    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
}

async function getNoteByID(req, res) {

    const note = await noteModel.findById(req.params.id);
    res.status(200).json({
        message: "Note fetched successfully",
        note: note
    })
}

async function updateNoteByID(req, res) {

    const note = await noteModel.findByIdAndUpdate(req.params.id, req.body, { new: true});
    res.status(200).json({
        message: "Note updated successfully",
        note: note
    })
}

async function deleteByID(req, res) {
    const note = await noteModel.findByIdAndDelete(req.params.id);
    res.status(200).json({
        message: "Note deleted successfully",
        note: note
    })
}
module.exports = { createNote, getAllNotes, getNoteByID, updateNoteByID, deleteByID }