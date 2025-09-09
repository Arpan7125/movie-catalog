const express = require('express');
const router = express.Router();
const c = require('../controllers/moviesController');

router.get('/', c.getMovies);
router.post('/', c.addMovie);
router.put('/:id', c.updateMovie);
router.delete('/:id', c.deleteMovie);

module.exports = router;
