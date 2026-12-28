# cReal website: existing functionality

This is what the current site does, as of December 2026.
It leaves out how the site looks, on purpose: only the logo, the key color and the content carry over to the redesign.
What should change is in [proposal.md](proposal.md).

## Who cReal is

- A DJ. The current introduction, "DJ and event organizer, occasionally rapping double times", describes a character, not a range of services.
- Performs at hacker events, clubs, conferences, company parties, a pride parade and graduation balls.
- The site lists 23 sets since 2018: 8 in Kassel, 6 in Karlsruhe, 3 in Hamburg, and one each in Baunatal, Berlin, Cologne, Frankfurt, Mildenberg and Potsdam.
- Published mixes cover trap, house, future house, acid techno, drum and bass and 90s.
- One FAQ answer offers DJ workshops. That is outdated: there are none.

## Fixed brand elements

- Logo: `assets/logo/creal.svg`, a ring crossed by a diagonal bar, inverted where the two overlap. It can be read as a rotary knob or as a record with a tonearm.
- Key color: `#ecc94b`, a warm yellow. It has about 1.6:1 contrast on white, so it cannot carry text or icons on a light background.
- Name: "cReal" with a lowercase c and an uppercase R. "DJ cReal" is the site name.

## Pages

English lives at the root and German under `/de`.

### Home `/`

- Shows the name, a one-line introduction and a fixed list of cities that links to the events.
- Main action: read testimonials. Second action: book cReal.

### Events `/events`

- Lists all events in up to three groups: current, upcoming, past. Empty groups are hidden.
- An event has a title, start, optional end, location, description (Markdown), image and external link.
- An event can contain several gigs, each with the same fields. A gig's image is loaded but never shown.
- Without an end time, an event counts as running for two hours.
- A pulsing marker highlights the running or next event.

### Mixes `/mixes/`

- Browses folders of audio files in cloud storage. Folders can be nested and can have a cover.
- Every folder and every mix has its own address, and opening a mix's address selects it for playback.
- Per mix: play, download (file size in a tooltip), copy link, marker for the one playing.
- Old `/player` links redirect here.

### Player, on every page

- Appears once a mix is started and keeps playing while the visitor navigates.
- Large screens: cover, title, seek bar, the mixes that follow, and the song currently playing within the mix if a tracklist exists.
- Small screens: play/pause, cover, title and a progress line. No seeking, no skipping, no current song.
- Continues with the next mix in the folder.
- Remembers the mix and the position across reloads.
- Works with lock screen and media keys. Space toggles playback, left and right arrows seek five seconds.
- Asks for a tap when the browser blocks automatic playback, and warns before a playing page is closed.

### Testimonials `/testimonials`

- Name, role, quote, optional photo and optional link per testimonial, then a call to book.

### Contact `/contact`

- Every "Book cReal" link leads here.
- Fields: name, email address, message, captcha. All are required.
- Links to the technical rider, warns before a started message is lost, and confirms after sending.

### Technical rider `/rider`

- What cReal brings: Denon DJ Prime GO+, music on USB sticks, headphones, and on request a microphone, laptop and hotspot.
- What the venue provides: audio connection, ideally monitors, a table of at least 50 × 35 cm, power for sets over two hours, and cover when outdoors.
- Good to know: battery operation for at least two hours, streaming, soundcheck, use of a venue microphone.
- Ends with a call to book.

### Song suggestions `/suggestions`

- Fields: artist, title, optional comment.
- Saves the suggestion for cReal. Visitors see no list and get no answer.
- Only one FAQ answer links here.

### FAQ `/faq`

- 17 expandable questions in alphabetical order, each with its own link.
- Most are jokes about what guests say to a DJ mid-set ("Are you the DJ?", "Play something good!").
- Only the logo in the footer links here.

### Legal notice `/legal-notice`, privacy policy `/privacy-policy`

- Generated from shared templates and linked in the footer.

## Across all pages

- Header: logo to home, events, testimonials, mixes, book. On small screens this is a menu.
- Footer: legal pages, language, cookie settings.
- Cookie banner on the first visit, with Google Analytics behind consent.
- Share images per page, sitemap including every mix, structured data for the site and the FAQ.
- The site can be installed as an app.
- Event, FAQ and testimonial lists support paging, but none is long enough to show it.

## Content on hand

- 23 event entries, 17 of them with an image. The newest is from June 2026, so nothing is upcoming.
- 38 mixes:
  - "Muesli Mix": 6 of cReal's own mixes, from 2017 to 2026. None has a length, description or tracklist.
  - "Trap Nation Mix": 30 monthly mixes from January 2018 to June 2020, plus 2 yearly ones. All have a metadata file, which can hold length, creation date, description, Mixcloud link and a tracklist with start times.
- 3 testimonials with photos: one organizer of a graduation ball, two private hosts.
- 17 FAQ entries.
- Photos of cReal at work, mostly attached to events in Strapi:
  - INFORMATIK 2025 conference, view over the decks onto the crowd (1080 × 1080).
  - Pride in Hamburg 2025, at a decorated float on a street full of confetti (720 × 1031).
  - GPN23, portrait at the decks in magenta light (1000 × 1000).
  - GPN21, the booth between two light tubes with the crowd in front (1280 × 1280).
  - Goethe Entrepreneurship Conference 2023, playing with a raised arm among dancers (1316 × 1316).
  - GMF Berlin 2018, hands on the decks in red light (1940 × 2601).
  - Posters naming cReal: Groove 'n Bounce 2026, KinkZ 2023, Clubbing-Rundgang 2018.
- General photos: a tall color photo of cReal from behind at the decks (4000 × 6000), and a small black-and-white portrait with a raised hand (400 × 600).
- Everything exists in German and English, except mix names.

### Selected events

- Karlsruhe, HfG, 6 June 2026
- Hamburg, Beat Boutique, 16 May 2026
- Potsdam, 18 September 2025
- Hamburg, Reeperbahn, 30 August 2025
- Cologne, 23 June 2023
- Frankfurt, Goethe University, 3 June 2023
- Berlin, Friedrichshain, 3 October 2018

### Own mixes

- Bounce Mix, June 2026
- House to Acid Techno Mix, June 2025, recorded in Karlsruhe
- D'n'b, 90s, House Mix, May 2022, recorded in Karlsruhe
- Trap Mix (feat. discoders), May 2022, recorded in Karlsruhe
- Future House Mix, July 2018, recorded at ARM in Kassel
- Muesli-Mix #1, February 2017

### Quotes, shortened from the testimonials

- "He was super flexible with any mood and played the right music. We really had a lot of fun!" Annika Wiesner, organizer of a graduation ball
- "Several people came up to me and thanked me for having cReal perform." Daniel Huhn, private host

## Where content comes from

- Events, gigs, testimonials and FAQ: Strapi, editable without a release.
- Mixes, covers and tracklists: files in cloud storage, matched by file name.
- Suggestions: a separate PostgreSQL database.
- Contact messages: a shared backend outside this repository.
- Rider and home page texts: code, so changing them needs a release.

## What the site was going for, and where it stops short

- **Win bookings.** Every page leads to contact, but the form does not ask for date, place or occasion, so each inquiry starts with a round of questions.
- **Prove experience.** Eight years of events are there, but only as one long list. Nothing sums them up, and an organizer cannot find events like their own.
- **Let the music speak.** The player is the most elaborate part of the site, yet the home page neither plays nor mentions a mix.
- **Tie mixes to nights.** Four of the six Muesli mixes carry the date of a listed event (GPN20 twice, GPN23, Zwischendeck). Neither side links to the other.
- **Answer "what song is this?"** The tracklists have start times, but only large screens show the song, and only while it plays.
- **Talk with the crowd.** Suggestions and FAQ are made for guests at a party, who have no way to discover them there.
- **Show what is live.** The header once had an indicator for current and upcoming events. It is commented out, and the home page never mentions the next date.
- **Group a festival's sets.** Gigs were built for this, but no event uses them yet. GPN20, GPN21 and hackumenta appear two or three times instead.
