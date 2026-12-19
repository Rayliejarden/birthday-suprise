# For Chals, with Love 💗
A personal HTML/CSS/JavaScript birthday surprise. No frameworks, external services, or package installation required.

## Preview locally
Unzip the project and open **index.html** in a current web browser. Click **Open Your Surprise**. The original soft instrumental music begins only after that click. Choose the checkbox if you'd prefer to open in silence. The site works without an internet connection.

## Make it your own
- **Main photo:** Replace `assets/images/main-photo.webp` (or change the path in `index.html`). If the new photo has a different size, update the HTML width and height attributes to its actual dimensions. The image keeps its own aspect ratio.
- **Photo caption:** Edit the `figcaption` directly under the main photo in `index.html`.
- **More gallery photos:** Copy images into `assets/images/gallery/`, then add objects to the `memories` array near the top of `script.js`. Give each a relative `src`, a `caption`, `alt` text, and category (`childhood`, `portraits`, or `adventures`). All 11 supplied photos are included unchanged.
- **Greetings and personal letter:** Edit the greeting, gift message, secret message, and letter paragraphs in `index.html`. Look for the comment "EDIT YOUR PERSONAL LETTER HERE". The messages are starter drafts; make them yours.
- **Little reminders:** Edit the `reminders` array in `script.js`.
- **Music:** Replace `assets/audio/little-love-song.mp3` with an MP3 you have permission to use, or set the audio element's relative `src` in `index.html` to your own file. The included track is an original instrumental created for this gift. The two WAV files are the original chime and celebration effects.
- **Design:** Customize the palette in the `:root` variables at the top of `style.css`. Fonts (Playfair Display, Jost, Caveat) are bundled under the SIL Open Font License; license files are included.
- **Technical:** The page uses mobile-friendly CSS media queries, native HTML buttons/dialog, lazy-loaded images, and reduced-motion support.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new repository (e.g. `birthday-surprise`).
2. Unzip the download. Upload the **contents** of the project to your repository: `index.html`, `style.css`, `script.js`, `assets/`, and optionally this README. Do not nest them in another folder.
3. Open your repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select the `main` branch and `/(root)`, and save.
5. Wait for the Pages deployment to finish. GitHub displays its live URL (typically `https://YOUR-USERNAME.github.io/birthday-surprise/`).
6. Before gifting, open the URL on your phone and test the music, envelope, gallery, and surprises. Send the URL to her only when you're ready.

**Privacy note:** GitHub Pages is typically publicly reachable, and a public repository exposes photos and messages. It is not a private password-protected gift. Ensure she is comfortable with these personal pictures being public (including the childhood picture). If not, keep the ZIP offline or use a private, access-controlled sharing option. Do not put confidential information in the HTML or JavaScript. The site has a noindex directive, but that is not access control.
