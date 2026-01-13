import { searchState } from './searchState.js';

export function useSearchActions() {
  const { search } = searchState();

  const clear = () => {
    search.value = '';
  };

  return {
    clear,
  };
}
