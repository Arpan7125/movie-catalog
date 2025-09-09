const pool = require('../config/db');

exports.getMovies = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM movies ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
};

exports.addMovie = async (req, res) => {
  try {
    const { title, director, genre, release_year, rating } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });

    const sql = `INSERT INTO movies (title, director, genre, release_year, rating)
                 VALUES (?, ?, ?, ?, ?)`;
    const params = [title, director || null, genre || null, release_year || null, rating || null];
    const [result] = await pool.execute(sql, params);
    res.status(201).json({ message: 'Movie added', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add movie' });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, genre, release_year, rating } = req.body;

    const sql = `UPDATE movies
                 SET title=?, director=?, genre=?, release_year=?, rating=?
                 WHERE id=?`;
    const params = [title || null, director || null, genre || null, release_year || null, rating || null, id];
    const [result] = await pool.execute(sql, params);

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Movie not found' });
    res.json({ message: 'Movie updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update movie' });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.execute('DELETE FROM movies WHERE id=?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Movie not found' });
    res.json({ message: 'Movie deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete movie' });
  }
};
