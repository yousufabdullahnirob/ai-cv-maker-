# Google Login Setup Guide (Real Life)

To enable "Real Life" Google Login (Log in with Gmail), you need to get credentials from Google and put them in your project.

## Step 1: Create a Project in Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (e.g., "CV Maker Auth").
3. Select the project.

## Step 2: Configure OAuth Consent Screen

1. Go to **APIs & Services > OAuth consent screen**.
2. Select **External** (if you want anyone with a Gmail account to log in) and click **Create**.
3. Fill in the required fields:
   - **App Name**: CV Maker
   - **User Support Email**: Your email
   - **Developer Contact Information**: Your email
4. Click **Save and Continue** multiple times (you can skip Scopes and Test Users for now, or add your email as a test user if in testing mode).

## Step 3: Create Credentials

1. Go to **APIs & Services > Credentials**.
2. Click **+ CREATE CREDENTIALS** -> **OAuth client ID**.
3. Select **Web application** as the Application type.
4. Name it "React Frontend".
5. **Authorized JavaScript origins**:
   - Add: `http://localhost:5173`
   - Add: `http://127.0.0.1:5173`
6. **Authorized redirect URIs**:
   - Add: `http://localhost:5173`
   - Add: `http://localhost:5173/google-callback` (or whatever you use on frontend)
7. Click **Create**.
8. **Copy** the **Client ID** and **Client Secret**.

## Step 4: Add to Backend (`backend/.env`)

Open `backend/.env` and add:

```env
GOOGLE_CLIENT_ID=your-client-id-here(ends with apps.googleusercontent.com)
GOOGLE_CLIENT_SECRET=your-client-secret-here
```

## Step 5: Add to Django Admin (Social Application)

1. Go to `http://127.0.0.1:8000/admin/`
2. Log in.
3. Go to **Social Accounts > Social applications**.
4. Click **Add social application**.
5. Provider: **Google**.
6. Name: **Google Auth**.
7. Client id: Paste your Client ID.
8. Secret key: Paste your Client Secret.
9. **Sites**: Select `example.com` (or create a new site for localhost if you prefer, but ID 1 is usually example.com which works if we configured `SITE_ID=1`). Add it to "Chosen sites" (move to right).
10. Click **Save**.

## Step 6: Frontend Integration

You need a "Sign in with Google" button on your frontend login page.
This button needs to:
1. Get an `access_token` or `code` from Google (using a library like `@react-oauth/google`).
2. Send that token to your backend API: `http://127.0.0.1:8000/api/google/`.
