const USER_KEY = 'user_token'

export function isUserLoggedIn() {
  return Boolean(localStorage.getItem(USER_KEY))
}

export function loginUser({ email, password }) {
  // demo: accept any non-empty email/password
  if (email && password) {
    localStorage.setItem(USER_KEY, JSON.stringify({ email }))
    return true
  }
  return false
}

export function logoutUser() {
  localStorage.removeItem(USER_KEY)
}

export default { isUserLoggedIn, loginUser, logoutUser }
