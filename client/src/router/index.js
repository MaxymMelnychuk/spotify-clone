import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Genres from '../views/Genres.vue';
import Tracks from '../views/Tracks.vue';

// Application routes
const routes = [
  { path: '/', component: Home },
  { path: '/genres', component: Genres },
  { path: '/genre/:id', component: Tracks }, // Dynamic route for genre tracks
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
