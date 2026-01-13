import axios from 'axios';

const DEEZER_API_BASE = 'https://api.deezer.com';

// Service for fetching and transforming Deezer API data
class DeezerService {
  async getGenres() {
    try {
      const response = await axios.get(`${DEEZER_API_BASE}/genre`);
      const genres = response.data.data.map((genre) => ({
        id: genre.id,
        name: genre.name,
        picture: genre.picture_small,
      }));
      return genres;
    } catch (error) {
      console.error('Error calling Deezer API (genres):', error.message);
      throw new Error('Unable to retrieve genres');
    }
  }
  async getGenreTracks(id) {
    try {
      const response = await axios.get(
        `${DEEZER_API_BASE}/editorial/${id}/charts/?limit=50&index=50`,
      );
      const tracks = response.data.tracks.data.map((track) => ({
        id: track.id,
        title: track.title,
        artist: track.artist.name,
        album: track.album.title,
        cover: track.album.cover_big,
        preview: track.preview,
        duration: track.duration,
      }));
      return tracks;
    } catch (error) {
      console.error('Error calling Deezer API (genres):', error.message);
      throw new Error('Unable to retrieve tracks');
    }
  }
}

export default new DeezerService();
