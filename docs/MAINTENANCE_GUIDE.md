# Maintenance guide

## Content

Edit page copy in the relevant HTML file. Keep the heading hierarchy intact and retain status notes until information is verified. Add only approved claims, figures, testimonials and links.

## Images

Preserve originals in `assets/`. Use explicit `width` and `height`, meaningful alt text and `loading="lazy"` below the fold. Obtain publication consent before exposing identifiable people.

## Contact and donations

Do not activate the contact form until an approved external form endpoint and privacy notice are configured. Do not add payment credentials or card collection to this static site until verified donation instructions are approved.

## Design and code

Brand tokens live at the top of `css/style.css`. Shared behavior is in `js/main.js`; gallery behavior is in `js/gallery.js`. Keep JavaScript optional for navigation and core page reading.
