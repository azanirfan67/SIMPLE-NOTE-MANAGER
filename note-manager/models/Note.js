const { getNotes, saveNotes } = require('../config/db');

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

class Note {
  static findByUser(userId) {
    const notes = getNotes();
    return notes
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }

  static findById(id) {
    const notes = getNotes();
    return notes.find(n => n.id === id) || null;
  }

  static create({ title, content, userId }) {
    const notes = getNotes();

    const newNote = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    notes.push(newNote);
    saveNotes(notes);
    return newNote;
  }

  static update(id, { title, content }) {
    const notes = getNotes();
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return null;

    notes[index] = {
      ...notes[index],
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    };

    saveNotes(notes);
    return notes[index];
  }

  static delete(id) {
    const notes = getNotes();
    const filtered = notes.filter(n => n.id !== id);

    if (filtered.length === notes.length) return false;

    saveNotes(filtered);
    return true;
  }
}

module.exports = Note;
