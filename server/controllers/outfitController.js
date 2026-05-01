const Outfit = require('../models/Outfit');
const { getWeatherData } = require('../services/weatherService');
const { getSuggestions, getDemoOutfits } = require('../services/outfitService');
const { getRecommendedColors } = require('../services/colorPsychologyService');

// 1. Suggest Outfit Logic
const suggestOutfit = async (req, res) => {
  const { lat, lon, gender } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ message: 'Latitude and Longitude are required.' });
  }

  try {
    // Get Real Weather
    const weatherData = await getWeatherData({ lat, lon });

    // Get Color Recommendations based on weather
    const colorRecommendations = getRecommendedColors(
      weatherData.current.condition,
      weatherData.current.description,
      weatherData.current.temp
    );

    // Get Suggestions based on that weather
    const suggestions = await getSuggestions(weatherData.current, { gender });

    // Send back weather, suggestions, and color recommendations
    res.json({
      weather: weatherData.current,
      location: weatherData.location,
      forecast: weatherData.forecast,
      suggestions,
      colorRecommendations
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const createOutfit = async (req, res) => {
  try {
    const newOutfit = await Outfit.create(req.body);
    res.status(201).json(newOutfit);
  } catch (error) {
    res.status(400).json({ message: 'Error creating outfit', error: error.message });
  }
};

// 3. Get All Outfits (for Gallery)
const getAllOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({}).sort({ createdAt: -1 });
    res.json(outfits);
  } catch (error) {
    console.error('Error fetching outfits:', error);
    res.json(getDemoOutfits('Spring', 'Unisex'));
  }
};

module.exports = { suggestOutfit, createOutfit, getAllOutfits };
