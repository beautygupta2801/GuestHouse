const USERS_KEY = "gh_users";
const CURRENT_USER_KEY = "gh_current_user";

function seedAdmin() {
  const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

  const adminExists = users.some(
    (user) => user.email === "admin@nitj.ac.in" && user.role === "admin"
  );

  if (!adminExists) {
    users.push({
      id: "admin-1",
      name: "Admin",
      email: "admin@nitj.ac.in",
      password: "admin123",
      role: "admin",
    });

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

seedAdmin();

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(userData) {
  const users = getUsers();

  const alreadyExists = users.find(
    (user) => user.email.toLowerCase() === userData.email.toLowerCase()
  );

  if (alreadyExists) {
    return {
      success: false,
      message: "User already exists with this email",
    };
  }

  const newUser = {
    id: Date.now().toString(),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    role: "guest",
  };

  users.push(newUser);
  saveUsers(users);

  return {
    success: true,
    message: "Registration successful",
    user: newUser,
  };
}

export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password",
    };
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

  return {
    success: true,
    message: "Login successful",
    user,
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