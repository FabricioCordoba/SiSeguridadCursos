const API_URL = 'https://script.google.com/macros/s/AKfycbzteJBxhfWC2o7IcQ_6Hq88IXzSGymnAzvBR-9vntQbm9EZYeKhvH5eUzABpafxtHw6/exec';

export async function fetchCertificates() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
