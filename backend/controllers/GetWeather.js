import axios from "axios";
import { redis } from "../lib/redis.js";
import { json } from "express";
export async function GetWeather(req, res) {
  const { city } = req.body;
  try {
    const cachedData = await redis.get(city);
    if (cachedData) {
      console.log("Data from cache");
      res.json(cachedData);
      return new Response(cachedData);
    }
    const response = await axios.get(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=M4NDRNJDYEZWESWTC9W8HYCEA&contentType=json`
    );

    if (!response) {
        res.json({ error: "City not found" });
      return new Response("City not found", { status: 404 });
    } else {
      console.log("Data from API");
      await redis.set(city, JSON.stringify(response.data));
      res.json(response.data);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
}
