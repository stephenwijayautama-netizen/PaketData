import api from "./base";

export const packageService = {
  getAll: async () => {
    return api.get("/packages");
  },
  
  getById: async (id) => {
    return api.get(`/packages/${id}`);
  },

  // Example of other methods
  create: async (data) => {
    return api.post("/packages", data);
  }
};
