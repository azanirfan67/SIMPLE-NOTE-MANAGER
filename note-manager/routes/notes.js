const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { isAuthenticated } = require('../middleware/auth');

// All note routes require authentication
router.use(isAuthenticated);

router.get('/', noteController.index);
router.get('/new', noteController.new);
router.post('/', noteController.create);
router.get('/:id', noteController.show);
router.get('/:id/edit', noteController.edit);
router.put('/:id', noteController.update);
router.delete('/:id', noteController.delete);

module.exports = router;
