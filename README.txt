ALPINE ASCENTS - Mountaineering Field Guide (eProject)

HOW TO RUN
1. Open the folder in VS Code and start "Live Server" on index.html
   (or run:  python -m http.server 8000   then open http://localhost:8000).
   Double-clicking index.html also works: the content then loads from js/data-fallback.js.
2. An internet connection is needed for Bootstrap, jQuery, Leaflet map tiles, Google Fonts and photos.

TECHNOLOGIES: HTML5, CSS3, Bootstrap 5, JavaScript, jQuery, Leaflet (OpenStreetMap), HTML5 Geolocation, JSON data store.

STRUCTURE
index.html          single page application shell
css/style.css       main styles          css/extras.css  ticker, counter, map, videos, lightbox
js/app.js           loads JSON, builds sections, menu, ticker, counter, map
data/*.json         all content (history, types, techniques, sheltering, hazards, records, clubs, stories, news, gallery, guidelines)

ASSUMPTIONS
- Visitor count is stored per browser (localStorage); no server is used.
- Location in the ticker needs the visitor to allow browser location access.
- Video cards open YouTube searches; add "youtubeId" to a video in data/gallery.json to embed it.
- Photos come from Unsplash URLs and need internet access.
