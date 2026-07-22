import { adminLogin } from "../api/axios"; // change path if needed

const authService = {
  login: async (email, password) => {
    const payload = {
      email,
      password,
    };

    const resp = await adminLogin(payload);

    if (resp.status) {
      localStorage.setItem("token", resp.token);
      localStorage.setItem("user", JSON.stringify(resp.data));
    }

    return resp;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

export default authService;