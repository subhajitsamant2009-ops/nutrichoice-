🥗 NutriFit — Nutrition & Exercise App

A fully offline-capable Progressive Web App (PWA) for tracking nutrition, logging meals, monitoring hydration, calculating BMI, and following exercise plans — installable on any phone like a native app.

Show Image
Show Image
Show Image
Show Image

📱 Live Demo
🔗 https://subhajitsamant2009-ops.github.io/Nutriloop/

✨ Features
PageWhat it does🥗 NutritionSearch 20+ foods, adjust serving size with a slider, view calories, protein, fat, carbs + 7 micronutrient bars (fiber, sugar, sodium, vitamin C, potassium, iron, calcium)📋 Meal LogLog foods directly from Nutrition page or add custom entries manually. Shows daily calorie, protein and carb totals. Delete entries anytime.💧 HydrationVisual 8-glass water tracker with clickable cups and motivational messages as you hit milestones⚖️ BMI CalculatorEnter weight, height, age and gender → get BMI score, category, colour-coded scale bar and personalised health advice🏃 Exercise Plans6 profiles — Beginner, Intermediate, Advanced, Senior 60+, Kids 6–14, Prenatal — each with 7 exercise cards and a full 7-day weekly plan🌙 Dark ModeToggle between light and dark themes with one tap📲 PWA / InstallableInstall on Android or iPhone home screen — works offline, no app store needed

🗂️ Project Structure
Nutriloop/
├── index.html           ← App shell and all page markup
├── manifest.json        ← PWA manifest (name, icons, theme)
├── sw.js                ← Service Worker (offline caching)
├── README.md            ← You are here
│
├── css/
│   ├── tokens.css       ← Design tokens + dark mode CSS variables
│   ├── layout.css       ← App shell, topbar, bottom nav, pages
│   ├── components.css   ← Shared: cards, buttons, inputs, pills, tips
│   ├── nutrition.css    ← Food grid, macro boxes, micronutrient bars
│   ├── log.css          ← Meal log entries and daily summary
│   ├── water.css        ← Water cup visual tracker
│   ├── bmi.css          ← BMI form, scale bar, result card
│   └── exercise.css     ← Profile tabs, exercise cards, weekly plan
│
├── js/
│   ├── data.js          ← All food data, exercise data, weekly plans
│   ├── theme.js         ← Dark / light mode toggle
│   ├── nav.js           ← Bottom navigation page switching
│   ├── nutrition.js     ← Food search, serving slider, nutrient panel
│   ├── log.js           ← Meal log add / delete / totals
│   ├── water.js         ← Water cup tracker logic
│   ├── bmi.js           ← BMI calculation and result rendering
│   ├── exercise.js      ← Profile tabs and exercise card rendering
│   └── main.js          ← DOMContentLoaded initialiser
│
└── icons/
    ├── icon-72.png
    ├── icon-96.png
    ├── icon-128.png
    ├── icon-144.png
    ├── icon-152.png
    ├── icon-192.png
    ├── icon-384.png
    └── icon-512.png

🚀 How to Run Locally
Option 1 — Just open it (simplest)
bash# Clone the repo
git clone https://github.com/subhajitsamant2009-ops/Nutriloop.git

# Open directly in browser
cd Nutriloop
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
Option 2 — Use Live Server (recommended for development)

Install VS Code
Install the Live Server extension
Open the Nutriloop folder in VS Code
Right-click index.html → "Open with Live Server"
App opens at http://127.0.0.1:5500

Option 3 — Use Python server
bashcd Nutriloop
python3 -m http.server 8000
# Open http://localhost:8000 in your browser

🌐 Deploy to GitHub Pages (Free Hosting)
Step 1 — Push to GitHub
bashgit init
git add .
git commit -m "Initial commit — NutriFit PWA"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Nutriloop.git
git push -u origin main
Step 2 — Enable GitHub Pages

Go to your repo on GitHub
Click Settings → Pages (left sidebar)
Under Branch → select main → folder / (root)
Click Save
Wait 1–2 minutes
Your app is live at:

   https://YOUR_USERNAME.github.io/Nutriloop/

📲 Install as a Mobile App (PWA)
Android (Chrome)

Open Chrome on your Android phone
Visit your GitHub Pages URL
A banner appears: "Add NutriFit to Home screen" → tap Install
OR tap Chrome's 3-dot menu ⋮ → "Add to Home screen"
NutriFit icon appears on your home screen ✅

iPhone / iPad (Safari)

Open Safari (must be Safari, not Chrome)
Visit your GitHub Pages URL
Tap the Share button ⎙ at the bottom
Scroll and tap "Add to Home Screen"
Tap Add (top right)
NutriFit icon appears on your home screen ✅


Once installed, the app opens full screen with no browser bar and works completely offline.


🎨 Customisation
Add a new food
Open js/data.js and add to the FOODS array:
js{
  id: "mango", label: "Mango", icon: "🥭",
  cal: 60, pro: 0.8, fat: 0.4, carb: 15,
  fiber: 1.6, sugar: 13.7, sodium: 1,
  vit_c: 36.4, potassium: 168, iron: 0.2, calcium: 11
}
Add a new exercise profile
Open js/data.js and add to PROFILES, EXERCISES, and WEEKLY_PLANS.
Change the app colours
All colours are CSS variables in css/tokens.css:
css:root {
  --green: #1D9E75;   /* primary brand colour */
  --blue:  #185FA5;   /* protein / water */
  --amber: #BA7517;   /* carbs / warnings */
  --red:   #E24B4A;   /* sodium / danger */
}
Change any value to instantly retheme the whole app.
Change app name
Edit manifest.json:
json{
  "name": "Your App Name",
  "short_name": "YourApp"
}
And update <title> in index.html.

✅ PWA Checklist
To verify your PWA is set up correctly:

Open Chrome → go to your GitHub Pages URL
Press F12 → click the Application tab
Check:

ItemExpectedManifest✅ name: NutriFit, all icons listedService Workers✅ sw.js — Status: activated and runningCache Storage✅ nutrifit-v1 with all files cached

🚨 Troubleshooting
ProblemFixStyles not loadingMake sure CSS files are inside the css/ folder, not in rootScripts not workingMake sure JS files are inside the js/ folder, not in rootInstall banner not showingMust be served over HTTPS — GitHub Pages handles this automaticallyIcons not showingIcons must be inside the icons/ folderiPhone install not workingMust use Safari on iOS, not ChromeOld version showingHard refresh: Shift + F5 (desktop) or clear browser cacheOffline not workingCheck that sw.js is in the root folder (same level as index.html)

📦 Tech Stack
TechnologyPurposeHTML5App structure and markupCSS3Styling with custom properties (no framework)Vanilla JavaScriptAll logic (no frameworks or libraries)PWA / Service WorkerOffline support and home screen installGoogle FontsDM Sans + DM Serif DisplayTabler IconsIcon library (CDN)GitHub PagesFree hosting

📄 Licence
MIT — free to use, modify, share, and distribute.

👤 Author
Subhajit Samant
GitHub: @subhajitsamant2009-ops

⭐ If you found this useful, give the repo a star!
