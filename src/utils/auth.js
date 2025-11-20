const TOKEN_KEY = 'admin_token'

export function isLoggedIn() {
  return Boolean(localStorage.getItem(TOKEN_KEY))
}

export function login(password) {
  // VERY simple placeholder: accept password 'admin123'
  if (password === 'admin123') {
    localStorage.setItem(TOKEN_KEY, 'ok')
    return true
  }
  return false
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
}

export default { isLoggedIn, login, logout }
