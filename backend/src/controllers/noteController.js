import Note from "../models/noteModel.js";

// Create a note
export const createNote = async (req, res) => {
  const { title, content } = req.body;
  try {
    const note = await Note.create({
      title,
      content,
      userId: req.user.id,
    });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all notes for logged-in user
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.findAll({ where: { userId: req.user.id } });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update a note
export const updateNote = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  try {
    const note = await Note.findOne({ where: { id, userId: req.user.id } });
    if (!note) return res.status(404).json({ message: "Note not found" });

    note.title = title || note.title;
    note.content = content || note.content;
    await note.save();

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete a note
export const deleteNote = async (req, res) => {
  const { id } = req.params;
  try {
    const note = await Note.findOne({ where: { id, userId: req.user.id } });
    if (!note) return res.status(404).json({ message: "Note not found" });

    await note.destroy();
    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
