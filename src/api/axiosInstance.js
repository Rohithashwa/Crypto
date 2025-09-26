import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000,
});

// Attach API key if present
instance.interceptors.request.use((config) => {
  const key = process.env.REACT_APP_COINGECKO_KEY;
  if (key) {
    // Add as header and as query param for compatibility
    config.headers['x-cg-api-key'] = key;
    config.params = { ...(config.params || {}), x_cg_demo_api_key: key };
  }
  return config;
});

export default instance;
