import axios from 'axios';
import { Country } from '../types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

// Create axios instance with timeout and error handling
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
});

// Test the API connection
apiClient.get('/name/united').catch(error => {
  console.log('API Test Response:', error.response?.status, error.response?.data);
});

// Add retry mechanism
apiClient.interceptors.request.use(config => {
  // @ts-ignore
  config.retryCount = config.retryCount || 0;
  return config;
});

// Add response interceptor for better error handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    
    // If we don't have a config, we can't retry
    if (!config) {
      return Promise.reject(error);
    }

    // @ts-ignore
    if (config.retryCount >= 3) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout - please try again');
      }
      if (error.response?.status === 404) {
        throw new Error('Country not found');
      }
      if (error.response?.status === 400) {
        console.error('API Error Details:', error.response?.data);
        throw new Error('Invalid request - please check the API documentation');
      }
      if (error.response?.status >= 500) {
        throw new Error('Server error - please try again later');
      }
      throw new Error(`Network error: ${error.message}`);
    }

    // Increment retry count
    // @ts-ignore
    config.retryCount = config.retryCount + 1;

    // Delay based on retry count
    const delay = config.retryCount * 1000;
    await new Promise(resolve => setTimeout(resolve, delay));

    console.log(`Retrying request (attempt ${config.retryCount}/3)...`);
    return apiClient(config);
  }
);

export const api = {
  getAllCountries: async (): Promise<Country[]> => {
    try {
      // Using region endpoint which is more reliable
      const regions = ['africa', 'americas', 'asia', 'europe', 'oceania'];
      const promises = regions.map(region => 
        apiClient.get(`/region/${region}`).then(response => response.data)
      );
      
      const countriesArrays = await Promise.all(promises);
      const allCountries = countriesArrays.flat();
      
      if (!allCountries || allCountries.length === 0) {
        throw new Error('No country data received');
      }
      
      // Map the response to only include the fields we need
      const countries = allCountries.map((country: any) => ({
        name: country.name,
        capital: country.capital,
        region: country.region,
        subregion: country.subregion,
        population: country.population,
        area: country.area,
        flags: country.flags,
        currencies: country.currencies,
        languages: country.languages,
        independent: country.independent,
        cca3: country.cca3,
        maps: country.maps,
        borders: country.borders,
        timezones: country.timezones
      }));
      
      return countries;
    } catch (error) {
      console.error('Error fetching all countries:', error);
      throw error;
    }
  },

  getCountryByName: async (name: string): Promise<Country[]> => {
    try {
      // First try to get by country code if the input is a 3-letter code
      if (name.length === 3) {
        try {
          const response = await apiClient.get(`${BASE_URL}/alpha/${name.toUpperCase()}`);
          return [response.data];
        } catch (err) {
          // If not found by code, continue with name search
        }
      }
      
      // Then try with full text match first
      try {
        const response = await apiClient.get(`${BASE_URL}/name/${encodeURIComponent(name)}?fullText=true`);
        return response.data;
      } catch (err) {
        // If full text match fails, try partial match
        const response = await apiClient.get(`${BASE_URL}/name/${encodeURIComponent(name)}`);
        return response.data;
      }
    } catch (error) {
      console.error('Error fetching country by name:', error);
      throw error;
    }
  },

  getCountriesByRegion: async (region: string): Promise<Country[]> => {
    try {
      const response = await apiClient.get(`${BASE_URL}/region/${encodeURIComponent(region)}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching countries by region:', error);
      throw error;
    }
  },

  getCountriesByLanguage: async (language: string): Promise<Country[]> => {
    try {
      const response = await apiClient.get(`${BASE_URL}/lang/${encodeURIComponent(language)}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching countries by language:', error);
      throw error;
    }
  },

  getIndependentCountries: async (): Promise<Country[]> => {
    try {
      const response = await apiClient.get(`${BASE_URL}/independent?status=true`);
      return response.data;
    } catch (error) {
      console.error('Error fetching independent countries:', error);
      throw error;
    }
  }
};