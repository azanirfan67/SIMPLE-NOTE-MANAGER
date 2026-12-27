const Note = require('../models/Note');

const noteController = {
  // GET /notes
  index(req, res) {
    const notes = Note.findByUser(req.session.userId);
    res.render('notes/index', {
      title: 'My Notes',
      notes,
      userName: req.session.userName,
    });
  },

  // GET /notes/new
  new(req, res) {
    res.render('notes/new', {
      title: 'New Note',
      error: null,
      formData: {},
      userName: req.session.userName,
    });
  },

  // POST /notes
  create(req, res) {
    const { title, content } = req.body;

    try {
      if (!title || !content) {
        throw new Error('Title and content are required');
      }

      Note.create({
        title,
        content,
        userId: req.session.userId,
      });

      res.redirect('/notes');
    } catch (err) {
      res.render('notes/new', {
        title: 'New Note',
        error: err.message,
        formData: { title, content },
        userName: req.session.userName,
      });
    }
  },

  // GET /notes/:id
  show(req, res) {
    const note = Note.findById(req.params.id);

    if (!note || note.userId !== req.session.userId) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Note not found',
        userName: req.session.userName,
      });
    }

    res.render('notes/show', {
      title: note.title,
      note,
      userName: req.session.userName,
    });
  },

  // GET /notes/:id/edit
  edit(req, res) {
    const note = Note.findById(req.params.id);

    if (!note || note.userId !== req.session.userId) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Note not found',
        userName: req.session.userName,
      });
    }

    res.render('notes/edit', {
      title: 'Edit Note',
      note,
      error: null,
      userName: req.session.userName,
    });
  },

  // PUT /notes/:id
  update(req, res) {
    const note = Note.findById(req.params.id);

    if (!note || note.userId !== req.session.userId) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Note not found',
        userName: req.session.userName,
      });
    }

    const { title, content } = req.body;

    try {
      if (!title || !content) {
        throw new Error('Title and content are required');
      }

      Note.update(req.params.id, { title, content });
      res.redirect(`/notes/${req.params.id}`);
    } catch (err) {
      res.render('notes/edit', {
        title: 'Edit Note',
        note: { ...note, title, content },
        error: err.message,
        userName: req.session.userName,
      });
    }
  },

  // DELETE /notes/:id
  delete(req, res) {
    const note = Note.findById(req.params.id);

    if (!note || note.userId !== req.session.userId) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Note not found',
        userName: req.session.userName,
      });
    }

    Note.delete(req.params.id);
    res.redirect('/notes');
  },
};

module.exports = noteController;
