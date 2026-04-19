// src/services/packageService.js
import axios from "axios";

const API_URL = "http://localhost:3000/packages";

export const getPackages = async (page, limit, filter = {}) => {
  const res = await axios.get(API_URL, {
    params: {
      _page: page,
      _limit: limit,
      _per_page: limit,
      ...(filter.provider && { provider: filter.provider }),
      ...(filter.quota && { quota_gte: filter.quota }),
      ...(filter.name && { name_like: filter.name }),
    },
  });

  // Handle both json-server v0 (array) and v1 (object with data property)
  const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
  const total = res.data.items || Number(res.headers["x-total-count"] || 0);

  return {
    data,
    total,
  };
};

export const getAllPackages = async () => {
  const res = await axios.get(API_URL);
  return Array.isArray(res.data) ? res.data : (res.data.data || []);
};