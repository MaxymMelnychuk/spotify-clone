import { ref, onMounted } from 'vue';
import DeezerService from '@/services/deezerServices';

export function useGenresActions() {
  const genres = ref([]);

  // Fetch genres on component mount
  const fetchGenres = async () => {
    const service = new DeezerService();
    genres.value = await service.getGenres();
  };

  onMounted(fetchGenres);

  return { genres, fetchGenres };
}
