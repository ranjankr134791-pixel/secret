export function isLoggedIn() {
  return Boolean(localStorage.getItem("workspace_id"));
}

export function logout() {
  localStorage.clear();
  window.location.href = "/";
}
