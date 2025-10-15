/**
 * Midterm API Project - COMP229
 *
 * Challenge: Implement the API logic for managing a collection of video games!
 *
 * Here's the setup:
 * A server is already running on port 3000 with an array of game objects.
 * Your mission is to implement the missing logic for each of the endpoints below.
 *
 * Endpoints:
 * 1. GET /api/games       - Retrieve the full list of games.
 * 2. GET /api/games/filter?genre=[genre name] - Retrieve games by genre match.
 * 3. GET /api/games/:id   - Retrieve a game by its index.
 * 4. POST /api/games      - Add a new game to the library.
 * 5. PUT /api/games/:id   - Update a game by its index.
 * 6. DELETE /api/games/:id - Remove a game from the library by its index.
 *
 * The array of games is already defined for you, but you need to bring the logic
 * to life. Test your work using tools like Postman, Thunder Client, or Insomnia.
 *
 * Submission Requirements:
 * 1. Screenshots: Provide one per endpoint, showing the request details and a
 *    successful response with the correct status code.
 * 2. Code Submission: Zip your project, share the repo link, and ensure your
 *    personalized games are present.
 *
 * Good luck, and may your code be bug-free!
 */

const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());

// Serve static files (e.g., images, CSS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Array of game objects
let games = [
  { title: 'The Legend of Zelda: Breath of the Wild', genre: 'Adventure', platform: 'Nintendo Switch', year: 2017, developer: 'Nintendo' },
  { title: 'God of War', genre: 'Action', platform: 'PlayStation 4', year: 2018, developer: 'Santa Monica Studio' },
  { title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC', year: 2017, developer: 'Team Cherry' },
  { title: 'Forza Horizon 5', genre: 'Racing', platform: 'Xbox Series X|S', year: 2021, developer: 'Playground Games' },
  { title: 'Stardew Valley', genre: 'Simulation', platform: 'Nintendo Switch', year: 2016, developer: 'ConcernedApe' },
  { title: 'Super Metroid', genre: 'Action-Adventure', platform: 'Super Nintendo Entertainment System(SNES)', year: 1994, developer: 'Nintendo R&D1' },
  { title: 'Super Mario 64', genre: 'Platformer', platform: 'Nintendo 64', year: 1996, developer: 'Nintendo EAD' }
];

// Set the port for the server
const PORT = 3000;

// Serve the instructions HTML file (index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/index.html'));
});

// API Endpoints

// GET /api/games
// Description: Get all games
// Task: Implement logic to return the full list of games
app.get('/api/games', (req, res) => {
  res.status(200).json(games);
});

// GET /api/games/filter?genre=[genre name]
// Description: Filter games by genre
// Task: Implement logic to return games matching the specified genre
app.get('/api/games/filter', (req, res) => {
  const genre = req.query.genre;
  if (!genre) 
    return res.status(400).json({error: "Input for genre is required!"});
  const genreGames = games.filter(g => g.genre === genre);
  res.status(200).json(genreGames);
});

// GET /api/games/:id
// Description: Get a specific game by ID
// Task: Implement logic to return a game by its index (ID)
app.get('/api/games/:id', (req, res) => {
  const index = Number(req.params.id);
  if (!Number.isInteger(index) || index < 0 || index >= games.length) {
    return res.status(404).json({ error: "Game cannot be found!"});
  }
  return res.status(200).json(games[index]);
});

// POST /api/games
// Description: Add a new game
// Task: Implement logic to add a new game to the array
app.post('/api/games', (req, res) => {
  const { title, genre, platform, year, developer } = req.body || {};
  if (!title || !genre || !platform || year == null || !developer) {
    return res.status(400).json({ error: "All five fields must be added!" })
  }
  if (!Number.isInteger(year)) {
    return res.status(400).json({ error: "The value of Year must be an integer!"});
  }
  const newGame = { title, genre, platform, year, developer };
  games.push(newGame);
  return res.status(201).json({ message: "Game has been added successfully!", index: games.length - 1, game: newGame});
});

// PUT /api/games/:id
// Description: Update a game by ID
// Task: Implement logic to update a game by its index (ID)
app.put('/api/games/:id', (req, res) => {
  const index = Number(req.params.id);
  if (!Number.isInteger(index) || index < 0 || index >= games.length) {
    return res.status(404).json({ error: "Game cannot be found!"});
  }
  const { title, genre, platform, year, developer } = req.body || {};
  if (!title || !genre || !platform || year == null || !developer) {
    return res.status(400).json({ error: "All five fields must be added!" })
  }
  if (!Number.isInteger(year)) {
    return res.status(400).json({ error: "The value of Year must be an integer!"});
  }
  games[index] = { title, genre, platform, year, developer };
  return res.status(200).json({ message: "Game has been updates successfully!", index, game: games[index]});
});

// DELETE /api/games/:id
// Description: Remove a game by ID
// Task: Implement logic to remove a game by its index (ID)
app.delete('/api/games/:id', (req, res) => {
  const index = Number(req.params.id);
  if (!Number.isInteger(index) || index < 0 || index >= games.length) {
    return res.status(404).json({ error: "Game cannot be found!"});
  }
  const removedGame = games.splice(index, 1)[0];
  return res.status(200).json({ message: "Game has been deleted successfully", removedGame, remainingGames: games.length });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
