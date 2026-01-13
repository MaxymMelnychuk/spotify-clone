import { onMounted } from 'vue';
import { playerState } from './playerState.js';
import { usePlayerStore } from './playerStore.js';

export function usePlayerEffects() {
  const { player, duration } = playerState();
  const playerStore = usePlayerStore();

  // Setup audio player metadata and store reference
  onMounted(() => {
    if (player.value) {
      player.value.addEventListener('loadedmetadata', () => {
        duration.value = player.value.duration;
      });
      playerStore.setPlayer(player.value);
    }
  });
}
