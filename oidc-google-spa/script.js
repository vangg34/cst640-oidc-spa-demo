const GOOGLE_CLIENT_ID = '406479175733-btl7kb8r4sv7ufk7v19e01gq869vugme.apps.googleusercontent.com';
const STORAGE_KEY = 'oidc-demo-user';

const profilePanel = document.getElementById('profile-panel');
const signOutButton = document.getElementById('signout-btn');
const statusMessage = document.getElementById('status-message');
const googleButtonContainer = document.getElementById('google-signin');

function setStatus(message, type = '') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`.trim();
}

function decodeJwt(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map((char) => `%${(`00${char.charCodeAt(0).toString(16)}`).slice(-2)}`)
      .join('')
  );

  return JSON.parse(jsonPayload);
}

function saveUser(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

function clearUser() {
  localStorage.removeItem(STORAGE_KEY);
}

function loadUser() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : null;
}

function renderUser(profile) {
  document.getElementById('user-name').textContent = profile.name || 'Not provided';
  document.getElementById('user-email').textContent = profile.email || 'Not provided';
  document.getElementById('user-sub').textContent = profile.sub || 'Not provided';
  document.getElementById('profile-picture').src = profile.picture || 'https://via.placeholder.com/84';
  document.getElementById('profile-picture').alt = profile.name
    ? `${profile.name} profile picture`
    : 'User profile';

  profilePanel.classList.remove('hidden');
  signOutButton.classList.remove('hidden');
  setStatus('Authentication successful. User profile loaded.', 'success');
}

function handleCredentialResponse(response) {
  try {
    const profile = decodeJwt(response.credential);
    saveUser(profile);
    renderUser(profile);
  } catch (error) {
    console.error('Failed to process ID token.', error);
    setStatus('Authentication succeeded, but the ID token could not be processed.', 'error');
  }
}

function initializeGoogleSignIn() {
  if (!window.google || !google.accounts || !google.accounts.id) {
    setStatus('Google Identity Services failed to load. Refresh the page and try again.', 'error');
    return;
  }

  if (GOOGLE_CLIENT_ID === 'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE') {
    setStatus('Add your Google Client ID in script.js before testing login.', 'error');
    return;
  }

  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse,
    auto_select: false,
    cancel_on_tap_outside: true,
  });

  google.accounts.id.renderButton(googleButtonContainer, {
    theme: 'outline',
    size: 'large',
    shape: 'pill',
    text: 'signin_with',
    width: 260,
  });
}

signOutButton.addEventListener('click', () => {
  clearUser();
  profilePanel.classList.add('hidden');
  signOutButton.classList.add('hidden');
  setStatus('The browser session has been cleared for this demo.');
});

window.addEventListener('load', () => {
  const savedUser = loadUser();
  if (savedUser) {
    renderUser(savedUser);
  } else {
    setStatus('Ready for sign-in.');
  }

  initializeGoogleSignIn();
});
