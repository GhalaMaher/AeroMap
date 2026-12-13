AEROMAP MAPS — STANDALONE WEBSITE (FIXED)

Open index.html in a modern browser, or serve this folder with a local web server.
The animated AeroMap intro is followed by a login screen on every fresh page load.

MAP FEATURES
- Nearby Places updates for the selected building and floor.
- Clicking a Nearby Place opens its exact building/floor and displays a destination marker on the floor-plan.
- Emergency exit list items and emergency-exit map markers select and highlight the corresponding exit.
- Pin-only edition: selecting a room or Nearby Place moves the airplane destination pin to that location. No blue route, tracking line, route arrows, or animated route dot is displayed. Any red/yellow markings already printed on the supplied floor-plan images remain part of the source maps.
- Floor buttons are ordered with Ground Floor first, followed by numeric floors in ascending order.
- Building 1 Ground Floor includes Cafeteria and Restrooms; simulator / Slemiter destinations are listed on Building 1 Floor 1. Building 2 includes safety-practice training areas.

LOGIN NOTE
Create an account from the login screen, then use that email/password to sign in. Account records are stored in this browser on this device; this prototype is not connected to a secure server or shared account database. Do not use a real or reused password. Production login requires a backend authentication service.

LOCAL SERVER
From this folder run: python -m http.server 8000
Then open http://localhost:8000

ROUTE TEST NOTES
- JavaScript syntax check passed.
- Automated corridor-graph test generated a route for all 232 room entries across the configured buildings/floors.
- This checks route-graph connectivity and fallback behavior; final real-world door access and visual alignment should still be confirmed against the academy's authoritative floor plans.

2026-10-19 targeted fix: B1 ground cafeteria uses original 180px yellow-pixel routing; B2 ground/first uses only detected yellow corridor, no off-corridor manual fallback. If no connected highlighted route exists, the line is hidden. Other floors unchanged. Visual in-browser verification is still required.


Update notes (Nov 2026): login screen bypassed for direct map access; Building 1 Floor 1 includes ten dedicated simulator gate destinations split five left / five right; Building 3 Floor 1 parking plan added and revised Floor 2, 3, 4 and 6 plans applied.


2026-11-14 floor-plan additions
- Building 1 Floor 4 added from the supplied marked floor-plan, including the Recreation Area, Dining Area, Elevator Lobby, Mechanical Room and Stores. Its corridor route uses a connected centerline constrained to the highlighted central corridor; roof-deck areas are excluded.
- Building 2 Floor 2 added from the supplied floor-plan. The Staircase location is searchable. The supplied Floor 2 sheet contains no red-marked route, so AeroMap intentionally shows the destination pin without drawing a tracking line on this floor.
- Validation: JavaScript syntax check passed; all 15 configured floor-image references resolve to existing local assets. Automated browser interaction was blocked by the test environment, so final visual confirmation on the user's browser/device is still recommended.

Update notes (Nov 2026): simulator/Slemiter destinations are shown on Building 1 Floor 1 only; simulator room pins and nearby-place entries have been removed from Building 1 Ground Floor. The obsolete downstairs simulator transition was removed.


2026-11-23 PIN-ONLY EDITION
- Refreshed all 15 floor-plan image assets from the latest supplied multi-building floor-plan sheet.
- Destination interaction is pin-only: no drawn route or tracking overlay is displayed.
- Nearby Places and searchable room destinations remain available.

AMT SCHOOL standalone map update:
- The existing main building-selection screen is unchanged.
- Selecting PSAA / AMT SCHOOL opens a separate AMT map experience.
- Ground Floor offers the complete plan first, then AREA A through AREA G.
- First Floor offers the complete plan first, then AREA A through AREA C.
- AMT map assets are stored in assets/amt/ and assets/amt/sections/.

2026-11-29 SEARCH + TRACKING REPAIR
- Added a dedicated AMT School room/place search for the supplied Ground and First Floor plans.
- Search results identify the floor and AREA, open the complete floor plan, and calculate a route from the defined floor origin.
- AMT ground-floor origin is the main entrance; first-floor origin is the central lift lobby.
- Added an animated aircraft marker that follows the calculated route; the blue route remains overlaid on the red corridor route.
- Improved red-route component selection to avoid snapping the origin to tiny red symbols/arrowheads; route selection now prefers the nearest substantial corridor component.
- Search supports the room names and codes represented in the supplied AMT plans. Room pin coordinates are approximate visual placements and should be calibrated against on-site measurements before operational use.
- JavaScript syntax validation passed. Browser-level interaction testing was not available in this environment.


UPDATE 2026-12-06
Model 2 now includes PSAA / AMT School as a selectable campus map using PDF pages 16 (Ground Floor) and 17 (First Floor). The existing Model 1 maps and the existing Model 2 FOTB/FSTB/IFS maps are retained. PSAA room search and red-corridor route calculation use the Model 2 navigation flow.
