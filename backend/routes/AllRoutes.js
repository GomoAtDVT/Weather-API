import express from 'express';
import { GetWeather } from '../controllers/GetWeather.js';


export const AllRoutes = express.Router();

AllRoutes.get('/weather', GetWeather);