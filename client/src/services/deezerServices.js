// Service for fetching data from Deezer API via backend
export default class DeezerService {
  async getGenres() {
    try {
      const res = await fetch('http://localhost:5000/api/deezer/genre');
      const data = await res.json();
      return data.genres;
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  async getGenreTracks(id) {
    try {
      const res = await fetch(`http://localhost:5000/api/deezer/editorial/${id}/charts`);
      const data = await res.json();
      return data.tracks;
    } catch (error) {
      console.error(error);
      return [];
    }
  }
}
