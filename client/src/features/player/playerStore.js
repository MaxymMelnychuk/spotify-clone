import { defineStore } from 'pinia';
import { ref } from 'vue';

// Pinia store for audio player state
export const usePlayerStore = defineStore('player', () => {
  const currentTrack = ref(null);
  const isPlaying = ref(false);
  const audioPlayer = ref(null);

  function setPlayer(player) {
    audioPlayer.value = player;
  }

  // Load and play track with ready state check
  function playTrack(track) {
    currentTrack.value = track;
    isPlaying.value = true;
    if (audioPlayer.value) {
      audioPlayer.value.load();
      if (audioPlayer.value.readyState >= 3) {
        audioPlayer.value.play();
      } else {
        audioPlayer.value.addEventListener(
          'canplay',
          () => {
            audioPlayer.value.play();
          },
          { once: true },
        );
      }
    }
  }

  return { currentTrack, isPlaying, playTrack, setPlayer };
});
