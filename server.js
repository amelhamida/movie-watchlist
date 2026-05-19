const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to Database'))
  .catch(err => console.log(err));

// Movie Schema
const movieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  genre: String,
  watched: Boolean,
  rating: Number
  
});

const Movie = mongoose.model('Movie', movieSchema);

// Routes

// READ - Show all movies
app.get('/', async (req, res) => {
  const movies = await Movie.find();
  res.render('index', { movies });
});

// CREATE - Show form
app.get('/new', (req, res) => {
  res.render('new');
});

// CREATE - Add movie
app.post('/movies', async (req, res) => {
  await Movie.create({
    title: req.body.title,
    year: req.body.year,
    genre: req.body.genre,
    rating: req.body.rating,
    watched: req.body.watched === 'on'
  });
  res.redirect('/');
});

// UPDATE - Show edit form
app.get('/movies/:id/edit', async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.render('edit', { movie });
});

// UPDATE - Update movie
app.put('/movies/:id', async (req, res) => {
  await Movie.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    year: req.body.year,
    genre: req.body.genre,
    rating: req.body.rating,
    watched: req.body.watched === 'on'
  });
  res.redirect('/');
});

// DELETE - Delete movie
app.delete('/movies/:id', async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});