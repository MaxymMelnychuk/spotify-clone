import express from 'express';
import deezerController from '../controllers/deezerController.js';

// Initialize Express router
const router = express.Router();

// Define Deezer API routes
router.get('/genre', deezerController.getGenres);
router.get('/editorial/:id/charts', deezerController.getGenreTracks);

export default router;
