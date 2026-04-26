import API from "./api";

const CURRENT_USER_KEY = "gh_current_user";

export async function registerUser(userData) {
  const res = await API.post("/auth/register", {
    name: userData.name,
    email: userData.email,
    password: userData.password,
  });

  return {
    success: true,
    message: res.data.message,
    user: res.data.user,
  };
}

export async function loginUser(email, password) {
  const res = await API.post("/auth/login", {
    email,
    password,
  });

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(res.data.user));

  return {
    success: true,
    message: res.data.message,
    user: res.data.user,
  };
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
}

export function isAuthenticated() {
  return !!getCurrentUser();
}

export function isAdmin() {
  const user = getCurrentUser();
  return user?.role === "admin";
}