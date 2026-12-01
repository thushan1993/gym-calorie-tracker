# Gym Calorie Tracker

Your gym calorie app, free on GitHub Pages, with an icon on your iPhone home screen and an Excel file in your Google Drive.

App address (after setup): **https://thushan1993.github.io/gym-calorie-tracker/**

---

## Part 1: Make the GitHub repo (about 2 minutes)

1. Open https://github.com/new
2. Repository name: `gym-calorie-tracker`
3. Choose **Public**. (GitHub Pages is only free for public repos. Your food log is NOT in the repo. It stays on your phone and in your Drive.)
4. Leave everything else empty and tap **Create repository**.
5. Give Claude access to it: open https://github.com/apps/claude/installations/select_target , pick your account, choose **Only select repositories**, add `gym-calorie-tracker`, and save.
6. Tell Claude "done". Claude uploads the app and turns on GitHub Pages.

## Part 2: Get your Google Client ID (about 10 minutes, one time)

This lets the app save the Excel file into your own Google Drive. Use a computer if you can; it is easier than a phone.

1. Open https://console.cloud.google.com and sign in with the **same Google account** whose Drive you want to use.
2. At the top, click the project picker, then **New project**. Name it `Gym Calorie Tracker` and click **Create**. Make sure the new project is selected at the top.
3. Turn on Drive: in the search bar at the top, type **Google Drive API**, open it, and click **Enable**.
4. In the search bar, type **Google Auth Platform** and open it. Click **Get started**.
   - App name: `Gym Calorie Tracker`
   - User support email: your Gmail
   - Audience: **External**
   - Contact email: your Gmail
   - Tick "I agree", then **Create**.
5. On the left, click **Audience**. Under **Test users**, click **Add users**, type your Gmail, and **Save**. (Leave the app in "Testing". That is fine for personal use.)
6. On the left, click **Data access** > **Add or remove scopes**. Tick the one that ends in `/auth/drive.file` (you can search "drive.file"). Click **Update**, then **Save**.
7. On the left, click **Clients** > **Create client**.
   - Application type: **Web application**
   - Name: `Gym app`
   - **Authorized JavaScript origins** > Add URI: `https://thushan1993.github.io`
   - **Authorized redirect URIs** > Add URI: `https://thushan1993.github.io/gym-calorie-tracker/` (keep the `/` at the end)
   - Click **Create**.
8. Copy the **Client ID**. It looks like `123456789-abc123.apps.googleusercontent.com`.
9. Send it to Claude in the chat (it is not a password, it is safe to share). Claude puts it into the app for you.

## Part 3: Put the app on your iPhone

1. On your iPhone, open **Safari** (it must be Safari) and go to https://thushan1993.github.io/gym-calorie-tracker/
2. Tap the **Share** button (square with an arrow up), then **Add to Home Screen**, then **Add**.
3. Open the app from the new dumbbell icon.

## Part 4: Move your old data across

Your old log lives inside the Claude version, so copy it over once:

1. Open the old app in Claude. Go to **Back up and restore** > **Back up now** > **Copy all backup text**.
2. Open the new app from the home screen icon. Go to **Back up and restore**, paste into the box, and tap **Restore from text above**.

## Part 5: Save to Drive

Tap **Submit day** when your meals are logged. The first time, Google asks you to sign in:

- You may see **"Google hasn't verified this app"**. That is normal because you made it yourself. Tap **Continue**.
- Allow access to Drive files the app creates.

The app makes a folder called **Gym Calorie Tracker** in your Drive with one Excel file, **gym-calories-master.xlsx**. It has two sheets: Daily totals and Food details. The same file is updated each time you submit.

Google sign-in lasts about an hour, so you may be asked again next time. That's one tap.

## Good to know

- Your data is saved on your phone first. If there is no internet, nothing is lost. Submit again later.
- The home screen app keeps its own data, separate from Safari. Always open it from the icon.
- Make a backup now and then (Back up and restore) and keep the text in a note.
