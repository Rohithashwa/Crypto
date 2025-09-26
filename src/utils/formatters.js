export const formatCurrency = (value) => {
  if (value === null || value === undefined) return '-';
  return '$' + Number(value).toLocaleString();
};

export const formatPercent = (value) => {
  if (value === null || value === undefined) return '-';
  return Number(value).toFixed(2) + '%';
};
