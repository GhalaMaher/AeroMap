[README_AeroMap.md](https://github.com/user-attachments/files/36277669/README_AeroMap.md)
# AeroMap – Saudia Academy Indoor Navigation

AeroMap is a standalone web-based indoor wayfinding experience for Saudia Academy. It helps users explore academy buildings and floor plans, search for rooms and destinations, and view location markers and navigation paths on supported maps.

## Project Overview

The application includes two map models:

- **Model 1:** FOTB (Operations Building), FSTB (Safety Building), and IFS (Hospitality Building).
- **Model 2:** FOTB, FSTB, IFS, and PSAA / AMT School.

Users can select a building, choose a floor, browse available map sections, and search for supported room names or codes. The AMT School experience provides complete floor plans and section views for the Ground Floor and First Floor.

## Features

- Animated AeroMap introduction and academy building selection.
- Interactive campus and indoor floor-plan views.
- Building and floor selection.
- Search for supported rooms and destinations.
- Nearby Places and destination markers on supported building maps.
- Emergency-exit list and map-marker interactions where available.
- AMT School floor plans with section selectors:
  - Ground Floor: Areas A–G.
  - First Floor: Areas A–C.
- AMT School room/place search with route visualization and an animated aircraft marker.
- Switch between Model 1 and Model 2 for matching buildings while retaining the selected floor.
- Local image assets for maps, floor plans, and visual elements.

## Technologies

- HTML5
- CSS3
- JavaScript (vanilla)
- Local image assets (PNG and JPG)

No frontend framework or package installation is required for the standalone version.

## Project Structure

```text
AeroMap_CLEAN_FINAL/
├── index.html
├── styles.css
├── app.js
├── README.md
├── UPDATE_NOTES.txt
└── assets/
    ├── amt/
    │   └── sections/
    ├── campus/
    ├── model1/
    └── model2/
```

## Run Locally

### Option 1: Open directly

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

### Option 2: Use a local web server (recommended)

Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Important Notes

- This is a standalone frontend prototype. It does not connect to a production backend or shared account database.
- Any account information handled by browser-only functionality is local to the browser/device and should not be treated as secure authentication. Do not use a real or reused password.
- AMT School room-pin positions are approximate visual placements and should be calibrated against authoritative on-site measurements before operational use.
- Route and map behavior should be visually verified against the academy's authoritative floor plans before real-world deployment.
- The supplied school floor plans are available in Model 2; there is no matching AMT School plan in the supplied Model 1 map set.

## Deployment

The project can be hosted as a static website using GitHub Pages or another static web hosting service. Keep the `assets` folder alongside `index.html`, `styles.css`, and `app.js` so that the map images load correctly.

## Project

**AeroMap – Saudia Academy Indoor Navigation**
