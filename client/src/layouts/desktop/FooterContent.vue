<script setup>
  import { playerState } from '@/features/player/playerState';
  import { usePlayerActions } from '@/features/player/usePlayerActions';
  import { usePlayerEffects } from '@/features/player/usePlayerEffects';

  const { player, currentTime, progressWidth, progression } = playerState();
  const {
    currentTrack,
    isPlaying,
    duration,
    togglePlay,
    updateProgress,
    clickedProgress,
    convertTime,
  } = usePlayerActions();

  usePlayerEffects();
</script>

<template>
  <footer class="now-playing-bar flex justify-between items-center p-2">
    <p>Playing</p>

    <div class="flex flex-col justify-center gap-3">
      <audio
        class="audioPLayer"
        @timeupdate="updateProgress"
        ref="player"
        :src="currentTrack"
      ></audio>
      <div class="flex items-center gap-10 justify-center">
        <button
          class="cursor-pointer hover:brightness-180 hover:scale-103 p-2"
          aria-label="Previous"
        >
          <span aria-hidden="true">
            <svg class="w-5" role="img" aria-hidden="true" viewBox="0 0 20 20" fill="#B3B3B3">
              <path
                d="M6 7V17"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.0282 5.2672C17.4217 4.95657 18 5.23682 18 5.73813V18.2619C18 18.7632 17.4217 19.0434 17.0282 18.7328L9.09651 12.4709C8.79223 12.2307 8.79223 11.7693 9.09651 11.5291L17.0282 5.2672Z"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </button>
        <button @click="togglePlay()">{{ isPlaying ? 'Stop' : 'Play' }}</button>
        <button class="cursor-pointer hover:brightness-180 hover:scale-103 p-2" aria-label="Next">
          <span aria-hidden="true">
            <svg
              class="w-5 rotate-180"
              role="img"
              viewBox="0 0 20 28"
              aria-hidden="true"
              fill="#B3B3B3"
            >
              <path
                d="M6 7V17"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.0282 5.2672C17.4217 4.95657 18 5.23682 18 5.73813V18.2619C18 18.7632 17.4217 19.0434 17.0282 18.7328L9.09651 12.4709C8.79223 12.2307 8.79223 11.7693 9.09651 11.5291L17.0282 5.2672Z"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
      <div class="flex items-center gap-6 justify-between">
        <p class="text-xs">{{ convertTime(currentTime) }}</p>
        <div
          ref="progression"
          @click="clickedProgress($event)"
          class="w-100 h-6 relative flex items-center"
          role="progressbar"
          aria-label="Lecture audio"
          :aria-valuenow="currentTime"
          aria-valuemin="0"
          :aria-valuemax="duration || 0"
        >
          <div class="bg-zinc-800 w-full rounded-full h-1 absolute -z-1"></div>
          <span
            class="bg-white block h-1 rounded-full z-10"
            :style="{ width: progressWidth + '%' }"
          ></span>
        </div>
        <p class="text-xs">{{ convertTime(duration) }}</p>
      </div>
    </div>
    <p>Volume</p>
  </footer>
</template>
