import { jwtDecode } from "jwt-decode";

export const isUserLoggedIn = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const { exp } = jwtDecode(token); // use named import
    if (Date.now() >= exp * 1000) {
      localStorage.removeItem("token");
      return false;
    }
    return true;
  } catch {
    localStorage.removeItem("token");
    return false;
  }
};

export const logout = () => {
  localStorage.removeItem("token");
};
export const login = (token) => {
  localStorage.setItem("token", token);
};
