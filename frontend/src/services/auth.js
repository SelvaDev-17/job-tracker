export function login(email, password) {
  // Dummy login (later backend will replace this)
  if (email === "admin@gmail.com" && password === "admin123") {
    localStorage.setItem("token", "dummy-token-123");
    localStorage.setItem("user", JSON.stringify({ email }));
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function isLoggedIn() {
  return localStorage.getItem("token") !== null;
}
