<script setup>
  import { useRouter } from 'vue-router';
  import { useGenresActions } from '@/features/genres/useGenresActions.js';

  const router = useRouter();
  const { genres } = useGenresActions();

  function goTo(path) {
    router.push(path);
  }
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-white mb-4">Browse all</h1>
    <ul class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <a
        class="bg-zinc-800 rounded-lg p-4 hover:bg-zinc-700 transition-colors cursor-pointer aspect-video overflow-hidden relative"
        v-for="genre in genres"
        :key="genre.id"
        @click="goTo(`genre/${genre.id}`)"
        href="#"
      >
        <img
          class="w-30 h-30 rounded-md bg-zinc-300 object-cover absolute -right-3 -bottom-3 rotate-12"
          :src="genre.picture"
          :alt="genre.name"
          loading="lazy"
        />
        <strong class="text-xl absolute">{{ genre.name }}</strong>
      </a>
    </ul>
  </div>
</template>
