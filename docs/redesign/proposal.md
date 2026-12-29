# cReal website: proposal for the redesign

This is the brief for the new design, to be used together with [existing-functionality.md](existing-functionality.md), which lists the content and data on hand.
Do not look at the current site for layout or style.

## The goal

Within five seconds, a visitor thinks: this is a serious DJ who is booked all over the country.
Everything else follows from that, in this order:

1. **Impress**: the stage in motion, the name, the cities played.
2. **Prove it by ear**: one tap starts a set.
3. **Turn it into a booking**: an easy way to ask for a date.

Whatever serves none of the three is not on the site.

The look speaks the language of a club, but it must not scare off someone planning a company party or a graduation ball.
They should think "that is the quality I want", not "that is not for us".

## Reference

[pytromusic.com](https://www.pytromusic.com/) shows the right direction.

Take from it:

- One stage scene across the whole first screen, a silent video loop with a photo behind it, and the artist name set huge on top.
- A single line below the name, and a strip of the strongest credentials right below.
- Dates set like a tour poster: large day, large name, small place.
- Past highlights, picked by hand instead of listed in full.
- A short artist story, and very few words elsewhere.

Do differently:

- No follower or stream counts. cReal's proof is where cReal has played, not reach.
- A far lighter video: the reference uses a file of 45 MB, on phones too.
- Playback stays on the site instead of moving to embedded third-party players.
- An empty list of upcoming dates must never be the first thing a section says.
- It needs a look of its own: a visitor who knows both sites should not confuse them.

## Design direction

- Use the logo and `#ecc94b`. Everything else is open: typography, further colors, layout, motion. Make deliberate choices instead of a generic dark landing page with cards and gradients.
- Let footage and photos of real nights carry the site, large and dark, with little decoration around them.
- cReal often plays where cameras are forbidden. Many entries will never have a photo, so typography has to carry them: a city name set large is the normal case, not the fallback.
- Use yellow sparingly, so it marks what matters: play, book, live.
- The ring and bar of the logo suggest a knob or a record. This may become a motif, for example for playback progress, if it stays recognizable.
- Copy is short and confident. The humor may show in the artist story, nowhere else. German says "du".
- Do not invent facts: no prices, ratings, audience sizes, client logos or quotes. Mark missing content as a placeholder.

## Structure

- **Home** `/`: the show. It works on its own for a visitor who never leaves it.
- **Mixes** `/mixes/`
- **Events** `/events`
- **Booking** `/contact`, with the **rider** at `/rider`
- Legal notice and privacy policy

The navigation shows Mixes, Events and Booking, with Booking standing out.

## Pages

### Home

1. **First screen**: the stage as a silent video loop, the name, one line on the range of gigs, and two actions: listen and book.
   The line: "DJ, from underground clubs to weddings".
   It names no genres: those are cReal's taste, not the limit of what cReal plays, and they would turn away hosts who want pop.
   If an event is running or announced, it appears here.
2. **Cities**: a strip or a poster of names, large, without explanations.
   Hamburg, Berlin, Cologne, Frankfurt, Karlsruhe, Potsdam, Kassel.
3. **Listen**: one featured mix or video, large. It plays right there.
4. **Played at**: five to seven highlights in tour poster style, led by the city instead of the event name, then a link to all events.
   The venue and the date stand below the city, such as "Süss. War Gestern" in Berlin and "KinkZ" in Cologne.
   Each city appears only once.
   Upcoming dates come first when there are any. Otherwise the section consists of highlights only, without a notice that nothing is planned.
5. **Photos and footage**: a few large ones of the booth, the crowd and cReal.
6. **Your event**: one calm section that shows the full range in four groups:
   - Clubs and bars: club nights, bar evenings.
   - Underground and festivals: hacker camps, open airs, Pride.
   - Private parties: weddings, graduation balls.
   - Companies and trade fairs: staff parties, conferences, fair stands.

   Each group opens the booking form with that occasion selected.
   The text promises preparation for what the guests love, including music cReal has not played before.
7. **What hosts say**: the three quotes side by side, each with a large portrait, in this order: Annika, Daniel, Alex.
   The quote from the graduation ball comes first, as it praises taking wishes and reading the mood.
8. **About**: three or four short paragraphs. Organizing events and rapping double times appear here as traits, not as services.
   The favorite sounds belong here too, named as taste: acid techno, bounce and house.
9. **Booking**: the call to action, repeated.

### Mixes

- cReal's own mixes come first, each with cover, sound, length, date and the event it was recorded at.
- The Trap Nation series follows as a finished archive, grouped by year.
- Each mix has a page with its tracklist, if it has one. Tapping a song jumps to it, and the running song is highlighted.
- A mix can be shared from its start or from the current moment, using the phone's own share dialog.
- The download stays, but secondary and with its size: files run from 45 to 331 MB.

### Player

- Phones get the same abilities as large screens: tapping the compact player opens a full view with seeking, skipping, the current song and the tracklist.
- It can be closed.
- It keeps what it does today: playback across pages, resuming after a reload, lock screen controls, keyboard control.
- It never covers content or the booking action.
- It plays video as well as audio. A video opens large, shrinks to the compact player when the visitor moves on, and keeps playing.
- Mixes and videos share one list, and a set that exists as both offers a switch.

### Events

- Highlights first, with photo and a sentence. Then all events by year, compact.
- City and venue lead, with the quarter in place of a venue that stays unnamed, such as Reeperbahn. The event name is secondary and may be missing: a night can be listed as "Berlin, private event".
- Events can be filtered by city.
- A festival with several sets is one event, with its sets inside.
- An event links to its recording: "Listen to this night".
- Upcoming events can be added to a calendar.
- Entries without image or description must look intended: 6 of 23 have no image.

### Booking

- Fields: date, place, occasion, name, email address, message. "Not fixed yet" is a valid date.
- The occasions are the four groups from Home plus "Something else".
- Only email address, name and message are required.
- One quote next to the form, and a line on what happens after sending.
- A link to the rider, with its short version: a table, a socket and an audio connection.
- A started message is protected from getting lost, as today.

### Rider

- Keeps its content and its split into what cReal brings, what the venue provides and what is good to know.
- Gets a print layout on one page and a visible "last updated" date.

## Removed

- **Song suggestions**, including the database and API that only serve them.
- **FAQ**, including its content type in Strapi.
- **Testimonials page**: the quotes move to Home and Booking.
- **DJ workshops**, which only the FAQ mentioned.
- **Paging and breadcrumbs**: no list is long enough, and the site is flat.
- **Fixed city list on Home**: the cities played replace it, taken from the events.

`/testimonials`, `/faq` and `/suggestions` redirect to Home.

## Video

- **Loop on the first screen**: 10 to 15 seconds, no sound track, about 3 MB at most, in a landscape and a portrait version.
  The photo shows first and stays for visitors who prefer reduced motion or save data. A pause button is required.
  It is a static file of the site, so it can be cached.
- **Recorded sets**: files in the same Cloudflare R2 storage as the mixes, played by the site's own player.
  Delivery is free there, and storage costs [$0.0185 per GB and month beyond the first 10 GB](https://developers.cloudflare.com/r2/pricing/). The mixes take up 4.3 GB today.
  At 5 Mbit/s, an hour of video is about 2.3 GB.
- Offer two sizes per video, for example 1080p and 720p, as plain files do not adapt to the connection.
  If viewers on phones struggle, [Cloudflare Stream](https://developers.cloudflare.com/stream/pricing/) does adapt, at $5 per 1,000 minutes stored and $1 per 1,000 minutes watched.
- No embedded YouTube: it needs consent before it plays, and the site's security settings block foreign frames.
- Only publish footage from events that allowed filming, or film at a booth without an audience.

## Consent and analytics

- The consent dialog stays. Design it as part of the site: compact, accepting and declining equally easy, and never in front of the name, the play button or the booking button.
- Google Analytics stays behind consent, as today. It can count started mixes, watched videos and sent bookings.
- It only sees visitors who agree. Google Search Console adds the view from Google Search and needs nothing on the site.
- If complete numbers are ever needed, analyze the server's access logs. The [regulator of Baden-Württemberg](https://www.baden-wuerttemberg.datenschutz.de/faq-zu-cookies-und-tracking-2/) describes how this works without consent (section 3.1).
- Show events in the time of the venue. This makes the time zone cookie unnecessary.
- Load the captcha only on the booking page, once the visitor starts to fill in the form.

## What must survive

- German and English, with English at the root and German under `/de`.
- All mix links, `/events`, `/contact` and `/rider`.
- Share images, the sitemap with all mixes, and structured data. Add it for events and for cReal as an artist.
- Editing events and testimonials in Strapi.

## Accessibility and performance

- WCAG 2.2 AA, including text on photos and keyboard use of player and menu.
- `#ecc94b` belongs on dark backgrounds, or works as a surface with dark text on it.
- Respect reduced motion, and never start sound without a tap.
- German texts run longer than English ones, so check layouts in both.
- The first screen loads quickly on a phone on mobile data, despite video and photo. No audio loads before play is pressed.

## States to design

- Home and Events: event running, event announced, nothing planned. The last is today's situation, so design it first.
- Player: closed, compact, expanded, loading, waiting for a tap, failed.
- Mix: with and without tracklist, without cover.
- Video: loop playing, paused, replaced by the photo; recorded set large and compact.
- Event: with photo, without photo, without a public name.
- Consent dialog: on a phone, on a large screen, and its settings.
- Booking form: empty, invalid, sending, sent, failed. A failed form keeps its input.
- Lists that failed to load, and the page for unknown addresses.
- Long titles at a width of 360 px, such as "Gulaschprogrammiernacht".

## Content the design depends on

- The stage photo, at least 2400 px wide in landscape, plus a crop for phones.
- Raw footage for the loop.
- The choice of highlights, one per city, with their venues.
- The artist story.
- For the six own mixes: length, sound, cover, and a tracklist where known.
- In Strapi: separate fields for city and venue, a highlight mark and a mix link per event, an optional event name, and repeated festival entries turned into gigs.
- Permission of the photographers and of people who are recognizable.

## Later: only if there is demand

- A press kit with photos, artist story and logo.
- Social profiles, once it is decided which ones represent cReal.

## Deliberately left out

- QR codes at events with a page of their own. If one is ever printed, it should open the recording of that night, which needs no extra page.
- Prices: they depend on the occasion, and a wrong expectation costs more than a question.
- Accounts, comments and a blog: each needs steady care and impresses nobody.
