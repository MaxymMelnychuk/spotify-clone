import { ref } from 'vue';

// Audio player state
const player = ref(null);
const currentTime = ref(0);
const duration = ref(0);
const progression = ref(null);
let progressWidth = ref(0);

export function playerState() {
  return { player, currentTime, duration, progression, progressWidth };
}
