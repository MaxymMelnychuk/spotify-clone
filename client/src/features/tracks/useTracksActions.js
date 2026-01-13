import { tracksState } from './tracksState.js';
import DeezerService from '@/services/deezerServices.js';

export function useTracksActions() {
  const { tracks, genreName } = tracksState();

  // Fetch tracks and genre name in parallel
  async function fetchTracksAndGenre(genreId) {
    const service = new DeezerService();

    const [tracksData, genresData] = await Promise.all([
      service.getGenreTracks(genreId),
      service.getGenres(),
    ]);

    tracks.value = tracksData;

    const genre = genresData.find((g) => g.id === Number(genreId));
    genreName.value = genre?.name || '';
  }

  return { tracks, genreName, fetchTracksAndGenre };
}
