const Outfit = require('../models/Outfit');

const getDemoOutfits = (season, gender) => {
  const normalizedGender = gender
    ? gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase()
    : 'Unisex';

  return [
    {
      _id: `demo-${season.toLowerCase()}-casual`,
      name: `${season} Casual Look`,
      description: 'A lightweight everyday outfit for changing weather.',
      season: [season],
      items: ['Layered top', 'Comfort-fit bottoms', 'Everyday sneakers'],
      imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      category: 'casual',
      gender: normalizedGender,
      colors: ['Blue', 'White', 'Gray'],
    },
    {
      _id: `demo-${season.toLowerCase()}-work`,
      name: `${season} Smart Workwear`,
      description: 'Polished pieces that stay comfortable through the day.',
      season: [season],
      items: ['Structured layer', 'Tailored pants', 'Clean shoes'],
      imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      category: 'work',
      gender: normalizedGender,
      colors: ['Navy', 'White', 'Beige'],
    },
    {
      _id: `demo-${season.toLowerCase()}-travel`,
      name: `${season} Travel Ready`,
      description: 'Easy layers and movement-friendly essentials for a day out.',
      season: [season],
      items: ['Breathable jacket', 'Relaxed pants', 'Crossbody bag'],
      imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      category: 'travel',
      gender: 'Unisex',
      colors: ['Olive', 'Black', 'Cream'],
    },
  ];
};

const getSuggestions = async (weatherData, userPreferences = {}) => {
  const { temp, condition, season } = weatherData;

  // 1. Basic Query: Match season only (ignore temperature limits)
  // We look for outfits that are suitable for the current season
  const query = {
    season: season,
  };

  // 2. Add filters based on User Preferences (if provided)
  if (userPreferences.favoriteSeasons && userPreferences.favoriteSeasons.length > 0) {
    query.season = { $in: userPreferences.favoriteSeasons };
  }

  // Gender Filter
  if (userPreferences.gender) {
    // Normalize input to Title Case (male -> Male) to match Seed Data
    const searchGender = userPreferences.gender.charAt(0).toUpperCase() + userPreferences.gender.slice(1).toLowerCase();



    // Match requested gender OR Unisex OR outfits with no gender field (legacy)
    query.$or = [
      { gender: searchGender },
      { gender: 'Unisex' },
      { gender: { $exists: false } }
    ];
  }

  console.log("Final Query:", JSON.stringify(query, null, 2));

  // Fetch matching outfits (increased limit to ensure diverse categories are returned)
  try {
    const outfits = await Outfit.find(query).limit(100);
    console.log(`Found ${outfits.length} outfits`);

    if (outfits.length > 0) {
      return outfits;
    }
  } catch (error) {
    console.warn(`Outfit lookup failed, using demo outfits instead: ${error.message}`);
  }

  return getDemoOutfits(season, userPreferences.gender);

};

module.exports = {
  getSuggestions,
  getOutfitSuggestions: getSuggestions, // Alias for controller
  getDemoOutfits,
};
