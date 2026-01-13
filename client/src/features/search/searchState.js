import { ref } from 'vue';

const search = ref('');

export function searchState() {
  return { search };
}
