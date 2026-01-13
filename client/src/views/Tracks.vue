<script setup>
  import { onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  import { useTracksActions } from '@/features/tracks/useTracksActions.js';
  import { usePlayerActions } from '@/features/player/usePlayerActions.js';

  const { tracks, genreName, fetchTracksAndGenre } = useTracksActions();
  const { playTrack } = usePlayerActions();

  const route = useRoute();
  const genreId = route.params.id;

  // Load tracks when component mounts
  onMounted(() => {
    fetchTracksAndGenre(genreId);
  });
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-white mb-4">{{ genreName }}</h1>
    <ul class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <a
        class="bg-zinc-800 rounded-lg p-4 hover:bg-zinc-700 transition-colors cursor-pointer"
        v-for="track in tracks"
        :key="track.id"
        @click.prevent="playTrack(track.preview)"
        href="#"
      >
        <div class="flex items-center space-x-4 relative h-full">
          <img
            class="w-16 h-16 rounded-md bg-zinc-300 object-cover"
            :src="track.cover"
            :alt="track.title"
            loading="lazy"
          />
          <div class="flex flex-col justify-center">
            <strong>{{ track.title }}</strong>
            <p>{{ track.artist }}</p>
          </div>
        </div>
      </a>
    </ul>
  </div>
</template>
