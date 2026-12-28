# cReal website: proposal for the redesign

This is the brief for the new design, to be used together with [existing-functionality.md](existing-functionality.md), which lists the content and data on hand.
Do not look at the current site for layout or style.

## The idea

The current site is sorted by content type: events, testimonials, mixes, FAQ.
Its visitors come with one of four intentions, and the new site is sorted by those:

1. **"Should I book cReal?"** Hosts and organizers who want to hear the music, see proof and check a date. They matter most.
2. **"I want to listen."** People who follow a shared link or remember a night.
3. **"I'm at the party right now."** Guests on a phone, in the dark, with one hand free and poor reception.
4. **"What do you need from us?"** Venue technicians who need the rider, often printed or forwarded.

A visitor should hear cReal within one tap and be able to ask for a date within two.

## Design direction

- Use the logo and `#ecc94b`. Everything else is open: typography, further colors, layout, imagery, motion.
- The ring and bar of the logo suggest a knob or a record. This may become a motif, for example for progress or loading, if it stays recognizable.
- The voice is direct, warm and dry, and says "du" in German. The FAQ sets the tone: "What does this button do?" "It might make people mad."
- cReal plays hacker camps, clubs, company parties and graduation balls. The design has to work for a parent booking a graduation ball as well as for a club.
- Music and photos of real nights carry the site. Avoid stock nightlife imagery and decoration that could belong to any DJ.
- Do not invent facts: no prices, client logos, ratings, follower counts or quotes. Mark missing content as a placeholder.

## New structure

- **Home** `/`
- **Mixes** `/mixes/`
- **Events** `/events`
- **Book** `/contact`, with the **rider** at `/rider`
- **Party** `/party`, for guests on the night
- Legal notice and privacy policy

The navigation shows Mixes, Events and Book, with Book standing out.
Party is linked in the footer and reached mainly through a QR code at the DJ booth.

## Pages

### Home

In order of importance:

1. Who cReal is, in one sentence, with a photo.
2. A play button that starts a chosen mix right there, and a button to book.
3. The next event. If one is running, it says so. If none is planned, show the latest one and invite the visitor to book. This is today's situation, so design it first.
4. Kinds of occasions, each with one past event as proof: clubs, hacker events and conferences, private parties, company events.
5. One or two testimonials.
6. The booking call.

### Mixes

- Put cReal's own mixes first, each with cover, genre, length, date and the event it was recorded at.
- Present Trap Nation as a finished series, grouped by year, below the own mixes.
- Give each mix a page with its tracklist. Tapping a song jumps to it, and the running song is highlighted.
- Share a mix from its start or from the current moment, using the phone's own share dialog.
- Keep the download, but make it secondary and show the size: files run from 45 to 331 MB.

### Player

- Give phones the same abilities as large screens: tapping the compact player opens a full view with seeking, skipping, the current song and the tracklist.
- Add a way to close it.
- Keep everything it does today: playback across pages, resuming after a reload, lock screen controls, keyboard control.
- Reserve space for it, so it never covers content or the booking button.

### Events

- Lead with what is running or next, then list the past by year in a compact form.
- Sum up the experience with figures counted from the data, such as sets, cities and years.
- Filter by kind of occasion, so an organizer finds events like their own.
- Show a festival with several sets as one event, with its sets inside.
- Link an event to its mix: "Listen to this night".
- Upcoming events can be added to a calendar.
- Design for entries with neither image nor description. Six of 23 have no image.

### Book

- Ask for what cReal needs to answer: date, place, occasion, number of guests, music wishes, name, email address, message.
- Require only name, email address, date and occasion. "Not fixed yet" is a valid date.
- Put a testimonial next to the form, and say what happens after sending.
- Offer workshops as an occasion, so they become visible at last.
- Give a short version of the rider ("a table, a socket and an audio connection are enough for most parties") with a link to the full one.
- Keep the protection against losing a started message.

### Rider

- Keep the content and its split into "what I bring", "what the venue provides" and "good to know".
- Add a print layout on one page and a visible "last updated" date.
- Add a simple connection diagram: controller to PA, monitors, power.

### Party

- One screen, made for a phone in a dark room: large targets, little text, fast on poor reception.
- Wish for a song with artist and title, plus an optional comment. The confirmation is honest: a wish, not a promise.
- Below that, the FAQ as a set of quick jokes, for example one question at a time with a button for the next.
- A link to the mixes for the way home.

## Removed or merged

- **Testimonials page**: three quotes do not fill a page. They work harder on Home and Book.
- **FAQ page**: moves to Party, where its audience is.
- **Suggestions page**: becomes the song wish on Party.
- **Paging**: no list needs it.
- **Breadcrumbs**: the site is flat. A link back from a mix to its series is enough.
- **Fixed city list on Home**: comes from the events instead, so it no longer omits Hamburg.
- **Cookie banner**: switch to analytics without cookies, or none, and check that nothing else needs consent. The first thing a visitor sees should be cReal.

## What must survive

- German and English, with English at the root and German under `/de`.
- Every address that is shared or indexed today. `/testimonials`, `/faq` and `/suggestions` redirect to their new places, and all mix links keep working.
- Links to single FAQ answers, such as `/faq#…`. The part after `#` never reaches the server, so Party has to keep the same anchors.
- Share images, the sitemap with all mixes, and structured data. Add structured data for events.
- Editing events, testimonials and FAQ in Strapi.

## Accessibility and performance

- WCAG 2.2 AA, including keyboard use of the player and the menu.
- `#ecc94b` is for dark backgrounds, or as a surface with dark text on it.
- Respect reduced motion, and never start sound without a tap.
- Home and Party load quickly on a mid-range phone on mobile data. No audio loads before play is pressed.

## States to design

- Home and Events: event running, event upcoming, nothing planned.
- Player: closed, compact, expanded, loading, waiting for a tap, failed.
- Mix: with tracklist, without tracklist, without cover.
- Forms: empty, invalid, sending, sent, failed. A failed form keeps its input.
- Lists that failed to load, and the page for unknown addresses.
- Long German words and titles at a width of 360 px, such as "Gulaschprogrammiernacht".

## Order of work

### First: design and existing data only

- New structure, all pages, redirects.
- Player on phones, tracklists, sharing from a moment.
- Booking details, sent as part of the existing message text.
- Party page with the existing suggestion form.

### Next: small content changes

- Strapi: kind of occasion per event, a mix link per event, and duplicate festival entries turned into gigs.
- Metadata files for the six own mixes: length, genre, tracklist where known. Genre is a new field.
- More testimonials, above all from a club, a conference and a company.
- More photos: cReal from the front, and crowds.

### Later: only if there is demand

- cReal marks song wishes as played, and guests see it.
- A press kit with photos, a short biography and the logo.
- A subscribable calendar or a message when new dates are announced.
- Event organization as a separate offer, once there is content to show for it.

## Deliberately left out

- Prices: they depend on the occasion, and a wrong expectation costs more than a question.
- A public vote on song wishes: it promises guests control over the set, which the FAQ jokes about for good reason.
- Accounts, comments and a blog: each needs steady care and helps none of the four visitors.
