import Note from "../models/Note.js";

export async function getAllNotes(_, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes method", error);
    res.status(500).json({ message: "Internal server issue" });
  }
}

export async function getNote(req, res) {
  try {
    const requestedNote = await Note.findById(req.params.id);

    if (!requestedNote)
      return res.status(404).json({ message: "note not found" });

    res.status(200).json(requestedNote);
  } catch (error) {
    console.error("Error in getNote method", error);
    res.status(500).json({ message: "Internal server issue" });
  }
}

export async function createANote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });

    await newNote.save();
    res.status(201).json({ message: "New note Created" });
  } catch (error) {
    console.error("Error in create Method", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateANote(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndDelete(
      req.params.id,
      { title, content },
      { new: true }
    );

    if (!updatedNote)
      return res.status(404).json({ message: "note not found" });
    res.status(200).json({ message: "note updated" });
  } catch (error) {
    console.error("Error in update method", error);
    res.status(500).json({ message: "internal error" });
  }
}

export async function deleteANote(req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);

    if (!deleteNote) return res.status(400).json({ message: "Note not found" });
    res.status(200).json({ message: "note deleted" });
  } catch (error) {
    console.error("Error in delete method");
    res.status(500).json({ message: "internal server error" });
  }
}
