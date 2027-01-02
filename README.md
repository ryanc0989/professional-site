# Ryan Cardone · Product portfolio

A single-page portfolio with a project map and a chronological view. Open `index.html` directly or serve this directory with any static host. No build step, dependencies, external fonts or API keys are required.

## Navigation

- Follow the three Disney routes or the earlier career line that joins at ABC News.
- Switch between Map and Timeline to keep the same project selected. The URL records both choices, for example `#map/cuento` and `#timeline/amex`.
- Tab to a stop and press Enter, or use the left and right arrow keys, Home and End. Narrow screens also have previous and next timeline controls.
- With JavaScript disabled, the projects appear as a chronological reading list.

## Maintenance

`index.html` holds the articles in chronological order, the SVG routes and the image credits. Each article supplies the name, dates, artwork, story, outcome and timeline accent. Keep its `data-id` stable for shared links. The visible headline in the timeline comes from the article’s h3.

`portfolio.js` builds the navigation and handles link state. When adding a Disney project, update `mapOrder` and position the stop in `style.css` using the SVG’s 840 × 600 coordinate system. The timeline splits at ABC News. If the number of earlier roles changes, adjust the period widths and rail selectors.

`assets/` contains product imagery and illustrations. Source links are in Image credits on the page.

## Review

Check Map and Timeline at 375, 768 and 1440 pixels wide. Select each stop, change views, reload a shared link and use Back. Check keyboard focus, the two footer dialogs and the mobile timeline controls. GitHub Pages can serve the root of the main branch without a build.

## Product case studies

Each Disney project links to a static page in `work/`. All six pages use `work/style.css` and link to the selected project in both the map and the timeline. Opening `index.html` locally works without a web server.

See the links under Sources & credits for public references and image credits. The National Geographic page includes the article controls and Library navigation visual from Matt Bonini’s design case study.
