/**
 * Color Psychology Service
 * Maps weather conditions to recommended colors based on psychological principles.
 */

const colorPsychology = {
  sunny: {
    mood: 'Energetic & Fresh',
    description: 'Cool tones feel refreshing in the heat',
    colors: ['Blue', 'White', 'Mint', 'Cream', 'Gray'],
    icon: 'SUN',
  },
  rainy: {
    mood: 'Mood Boost Needed',
    description: 'Bright colors combat gloomy weather',
    colors: ['Yellow', 'Orange', 'Pink', 'Red', 'Coral'],
    icon: 'RAIN',
  },
  cloudy: {
    mood: 'Balanced & Calm',
    description: 'Neutrals with pops of color',
    colors: ['Gray', 'Beige', 'Olive', 'Navy', 'Tan'],
    icon: 'CLOUD',
  },
  snowy: {
    mood: 'Warm & Cozy',
    description: 'Warm tones provide psychological warmth',
    colors: ['Burgundy', 'Brown', 'Navy', 'Olive', 'Cream'],
    icon: 'SNOW',
  },
  stormy: {
    mood: 'Bold & Confident',
    description: 'Match the dramatic mood',
    colors: ['Navy', 'Black', 'Purple', 'Gray', 'Burgundy'],
    icon: 'STORM',
  },
  clear: {
    mood: 'Bright & Cheerful',
    description: 'Vibrant colors for clear skies',
    colors: ['Blue', 'Yellow', 'Green', 'White', 'Pink'],
    icon: 'CLEAR',
  },
};

const getRecommendedColors = (weatherMain, weatherDescription = '', temperature = 20) => {
  const condition = weatherMain.toLowerCase();

  if (condition.includes('rain') || condition.includes('drizzle')) {
    return colorPsychology.rainy;
  }

  if (condition.includes('snow') || condition.includes('sleet')) {
    return colorPsychology.snowy;
  }

  if (condition.includes('thunder') || condition.includes('storm')) {
    return colorPsychology.stormy;
  }

  if (condition.includes('cloud') || condition.includes('overcast') || condition.includes('mist') || condition.includes('fog')) {
    return colorPsychology.cloudy;
  }

  if (condition.includes('clear') || condition.includes('sun')) {
    return temperature > 28 ? colorPsychology.sunny : colorPsychology.clear;
  }

  return colorPsychology.clear;
};

const isColorMatch = (outfitColors, recommendedColors) => {
  if (!outfitColors || !recommendedColors) return false;
  return outfitColors.some((color) => recommendedColors.includes(color));
};

const getColorMatchScore = (outfitColors, recommendedColors) => {
  if (!outfitColors || !outfitColors.length) return 0;
  if (!recommendedColors || !recommendedColors.length) return 0;

  const matchingColors = outfitColors.filter((color) => recommendedColors.includes(color));
  return Math.round((matchingColors.length / outfitColors.length) * 100);
};

const getColorEmoji = (colorName) => {
  const emojiMap = {
    Red: 'R',
    Orange: 'O',
    Yellow: 'Y',
    Green: 'G',
    Blue: 'B',
    Purple: 'P',
    Pink: 'P',
    Brown: 'N',
    Black: 'K',
    White: 'W',
    Gray: 'A',
    Beige: 'E',
    Navy: 'N',
    Burgundy: 'U',
    Olive: 'L',
    Tan: 'T',
    Cream: 'C',
    Mint: 'M',
    Coral: 'O',
  };

  return emojiMap[colorName] || 'O';
};

module.exports = {
  getRecommendedColors,
  isColorMatch,
  getColorMatchScore,
  getColorEmoji,
  colorPsychology,
};
