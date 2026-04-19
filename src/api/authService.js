import api from "./base";

export const authService = {
  login: async (credentials) => {
    // In a real app, this would be a POST to /auth/login
    // Here we might just check against db.json users
    const users = await api.get("/users");
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    
    if (!user) {
      throw new Error("Email atau password salah");
    }
    
    // Simulate token
    const token = "mock-jwt-token";
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    
    return { user, token };
  },
  
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};
