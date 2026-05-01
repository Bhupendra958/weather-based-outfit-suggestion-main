import axios from 'axios';
import API_BASE_URL from './config';

export const createOutfit = async (outfitData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/outfits`, outfitData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
