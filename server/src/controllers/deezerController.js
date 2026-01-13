import deezerService from '../services/deezerService.js';

// Controller for Deezer API endpoints
async function getGenres(req, res) {
  try {
    const genres = await deezerService.getGenres();
    res.json({ genres: genres });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getGenreTracks(req, res) {
  try {
    const id = req.params.id;
    const tracks = await deezerService.getGenreTracks(id);
    res.json({ tracks: tracks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export default { getGenres, getGenreTracks };
