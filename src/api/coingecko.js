import api from './axiosInstance';

export const fetchCoinsMarkets = async ({ page = 1, per_page = 50, order = 'market_cap_desc', search = '' } = {}) => {
  const params = {
    vs_currency: 'usd',
    order,
    per_page,
    page,
    price_change_percentage: '24h',
    sparkline: false,
  };
  const res = await api.get('/coins/markets', { params });
  let data = res.data || [];
  if (search && search.trim()) {
    const q = search.toLowerCase();
    data = data.filter((c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
  }
  return data;
};

export const fetchTrending = async () => {
  const res = await api.get('/search/trending');
  return res.data;
};

export const fetchCoinById = async (id) => {
  const res = await api.get(`/coins/${id}`, { params: { localization: false, tickers: false, market_data: true, community_data: false, developer_data: false, sparkline: false } });
  return res.data;
};
