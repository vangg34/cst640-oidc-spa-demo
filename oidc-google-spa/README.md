# OIDC Google SPA Demo

This project is a simple single-page application (SPA) that demonstrates social authentication using Google as an OpenID Connect (OIDC) provider. After a successful sign-in, the application displays basic demographic information from the returned ID token.

## Project Features

- Static single-page web application
- Social sign-in with Google Identity Services
- OIDC-based identity token handling
- Display of minimal user demographic information:
  - Name
  - Email
  - Google subject identifier
  - Profile photo
- Responsive user interface using plain HTML, CSS, and JavaScript

## Recommended Use for the Assignment

This project is intentionally lightweight so it is easy to:

- run locally,
- demonstrate in a short video,
- explain the authentication flow in a PowerPoint presentation, and
- upload to GitHub as a clean academic submission.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Google Identity Services
- OpenID Connect concepts through Google sign-in

## How OIDC Works in This App

1. The user opens the SPA.
2. The Sign in with Google button is rendered using Google Identity Services.
3. The user authenticates with Google.
4. Google returns an ID token to the browser.
5. The application decodes the token payload and displays basic identity attributes.

## Setup Instructions

### 1. Create a Google Cloud project

1. Open the Google Cloud Console.
2. Create a new project or use an existing one.
3. Configure the OAuth consent screen.
4. Create OAuth credentials for a **Web application**.
5. Add your local origin, such as:

```text
http://127.0.0.1:5500
http://localhost:5500
```

If you use a different local port, add that exact origin.

### 2. Copy your Google Client ID

After creating the OAuth client, copy the generated client ID.

### 3. Add the client ID to the project

Open `script.js` and replace this line:

```javascript
const GOOGLE_CLIENT_ID = 'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE';
```

with your real client ID.

### 4. Run the app locally

You can use any static file server. Two easy options are below.

#### Option A: VS Code Live Server

- Open the project folder in VS Code
- Right-click `index.html`
- Select **Open with Live Server**

#### Option B: Python local server

From the project folder, run:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Files Included

- `index.html` — application structure
- `styles.css` — responsive user interface styling
- `script.js` — Google OIDC login logic and ID token processing
- `README.md` — setup and usage documentation

## Demo Tips for the Presentation Video

During the video, show the following:

1. The login page before authentication
2. The `script.js` file where the Google client ID is configured
3. The sign-in flow using the Google button
4. The logged-in state with displayed user identity information
5. The sign-out button clearing the local session

## Important Note

This project is appropriate for a classroom demo. In a production environment, ID tokens should be validated server-side before trusting identity data.
