# Portfolio

Open `index.html` in a browser. There is nothing to install or build.

- **Content:** everything is in `js/content.js`. Copy a block to add a project or job.
- **Photos:** put files in `images/`, then set `src: "images/file.jpg"` on a photo slot in `js/content.js`. Write a short `alt` description too.
- **Videos:** use the same slots, for example `src: "images/demo.mp4"`. H.264 `.mp4` plays everywhere. Add `loop: true` for a silent repeating clip, or `poster: "images/still.jpg"` for a cover picture. Keep clips short: GitHub rejects files over 100 MB.
- **Going live before photos are ready:** set `showEmptyPhotoSlots: false`.
- **Colours and fonts:** the variables at the top of `css/style.css`. Each board colour is one `[data-theme=...]` block. To change the default, edit `data-theme="blue"` at the top of `index.html`.
- **Resume:** replace the PDF, and update `resume` in `js/content.js` (and the fallback link near the end of `index.html`) if its name changes.

## Publish with GitHub Pages

Push this folder to a repository, then choose Settings > Pages > Deploy from a branch > `main` / root.
