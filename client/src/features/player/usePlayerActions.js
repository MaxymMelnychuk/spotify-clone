import { computed } from 'vue';
import { playerState } from './playerState.js';
import { usePlayerStore } from './playerStore.js';

export function usePlayerActions() {
  const playerStore = usePlayerStore();
  const { player, currentTime, duration, progression, progressWidth } = playerState();

  const currentTrack = computed(() => playerStore.currentTrack);
  const isPlaying = computed(() => playerStore.isPlaying);

  // Play/pause toggle
  function togglePlay() {
    if (playerStore.isPlaying === false) {
      playerStore.isPlaying = true;
      player.value?.play();
    } else {
      playerStore.isPlaying = false;
      player.value?.pause();
    }
  }

  function updateProgress() {
    if (!player.value) return;
    currentTime.value = player.value.currentTime;
    progressWidth.value = (currentTime.value / duration.value) * 100;
  }

  // Seek to position when clicking progress bar
  function clickedProgress(event) {
    const position_bar = event.clientX - progression.value.offsetLeft;
    const inPercent = (position_bar / progression.value.offsetWidth) * 100;
    progressWidth.value = inPercent;

    const fraction = inPercent / 100;
    currentTime.value = fraction * duration.value;
    player.value.currentTime = currentTime.value;
  }

  function convertTime(time) {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  function playTrack(track) {
    playerStore.playTrack(track);
  }

  return {
    currentTrack,
    isPlaying,
    duration,
    togglePlay,
    updateProgress,
    clickedProgress,
    convertTime,
    playTrack,
  };
}
