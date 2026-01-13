import { ref } from 'vue';

// State for tracks and current genre
const tracks = ref([]);
const genreName = ref('');

export function tracksState() {
  return { tracks, genreName };
}
