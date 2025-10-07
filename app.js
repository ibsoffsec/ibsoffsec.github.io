// Simulated hardcoded users
const users = {
  'admin': 'password123',
  'user1': 'pass1',
  'user2': 'pass2'
};

const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');
const loginSection = document.getElementById('loginSection');
const profileSection = document.getElementById('profileSection');
const profileUsername = document.getElementById('profileUsername');
const logoutBtn = document.getElementById('logoutBtn');
const welcome = document.getElementById('welcome');

function showProfile(username) {
  loginSection.style.display = 'none';
  profileSection.style.display = 'block';
  profileUsername.textContent = username;
  welcome.textContent = `Welcome, ${username}!`;
}

function showLogin() {
  profileSection.style.display = 'none';
  loginSection.style.display = 'block';
  welcome.textContent = '';
}

// Handle login
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!users.hasOwnProperty(username)) {
    message.textContent = "Username does not exist. Please try again.";
  } else if (users[username] !== password) {
    message.textContent = "Incorrect password. Please try again.";
  } else {
    // Successful login
    message.textContent = "";
    localStorage.setItem('username', username);
    showProfile(username);
  }
});

// Handle logout
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('username');
  showLogin();
});

// Auto-login if already in storage
window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('username');
  if (savedUser) showProfile(savedUser);
});
