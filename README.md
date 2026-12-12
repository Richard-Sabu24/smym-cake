# SMYM Poonjar Cake Orders

Installable web app for 31 wards and 17 cake variants. No build or dependencies.

## Hosting on GitHub Pages

On a plan supporting Pages for private repositories, choose Settings → Pages → Deploy from a branch → main → / (root) → Save. Only enable this if a publicly accessible web app is acceptable. A private personal repository does not restrict access to a published Pages site. Never commit backups or order exports.

## Install

Open the deployed HTTPS site, wait for Ready offline, then use Safari → Share → Add to Home Screen → Open as Web App → Add on iPhone, or Chrome → Add to Home screen → Install on Android. Launch the icon online once before going offline.

## Orders

Select a ward and date. Use plus/minus or type a quantity and tap outside the field. Entries on different dates add together. For corrections use History → Edit. Verify the date each day.

Orders stay in the browser or installed app on this device. No cloud sync. Back up JSON regularly and before removing the app or switching devices. Restore replaces all data. CSV is for reporting only.

For local development run python3 -m http.server 8000 and open http://localhost:8000/ on the same computer. Bump the cache version in sw.js for new releases.
