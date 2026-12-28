# cReal website: proposal for the redesign

This is the brief for the new design, to be used together with [existing-functionality.md](existing-functionality.md), which lists the content and data on hand.
Do not look at the current site for layout or style.

## The goal

Within five seconds, a visitor thinks: this is a serious DJ who has played places I respect.
Everything else follows from that, in this order:

1. **Impress**: the stage, the name, the places played.
2. **Prove it by ear**: one tap starts a set.
3. **Turn it into a booking**: an easy way to ask for a date.

Whatever serves none of the three is not on the site.

## Reference

[pytromusic.com](https://www.pytromusic.com/) shows the right direction.

Take from it:

- One stage photo across the whole first screen, with the artist name set huge on top.
- A single line for the sound, and a strip of the strongest credentials right below.
- Dates set like a tour poster: large day, large name, small place.
- Past highlights, picked by hand instead of listed in full.
- A short artist story, and very few words elsewhere.

Do differently:

- No follower or stream counts. cReal's proof is where cReal has played, not reach.
- Playback stays on the site instead of moving to embedded third-party players.
- An empty list of upcoming dates must never be the first thing a section says.
- It needs a look of its own: a visitor who knows both sites should not confuse them.

## Design direction

- Use the logo and `#ecc94b`. Everything else is open: typography, further colors, layout, motion.
- Let photos of real nights carry the site, large and dark, with little decoration around them.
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

1. **First screen**: stage photo, the name, a line for the sound, and two actions: listen and book.
   Draft for the sound, taken from the latest sets: "House, Bounce & Acid Techno".
   If an event is running or announced, it appears here.
2. **Credentials**: four or five names, no explanations.
   Draft: Chaos Communication Camp, Gulaschprogrammiernacht, Hamburg Pride, GMF Berlin, Beat Boutique Hamburg.
3. **Listen**: one featured mix, large, with the night it was recorded at. It plays right there.
4. **Played at**: five to seven highlights in tour poster style with photos, then a link to all events.
   Upcoming dates come first when there are any. Otherwise the section consists of highlights only, without a notice that nothing is planned.
5. **Photos**: a few large ones of the booth, the crowd and cReal.
6. **About**: three or four short paragraphs. Organizing events and rapping double times appear here as traits, not as services.
7. **Voices**: one or two short quotes from the testimonials, set large.
8. **Booking**: the call to action, repeated.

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

### Events

- Highlights first, with photo and a sentence. Then all events by year, compact.
- A festival with several sets is one event, with its sets inside. A repeated festival shows its history, such as four editions of Gulaschprogrammiernacht.
- An event links to its recording: "Listen to this night".
- Upcoming events can be added to a calendar.
- Entries without image or description must look intended: 6 of 23 have no image.

### Booking

- Fields: date, place, occasion, name, email address, message. "Not fixed yet" is a valid date.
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
- **Google Analytics**, and with it the cookie banner. See below.
- **Paging and breadcrumbs**: no list is long enough, and the site is flat.
- **Fixed city list on Home**: the credentials replace it.

`/testimonials`, `/faq` and `/suggestions` redirect to Home.

## Analytics

Analyze the server's own access logs, for example with GoAccess on the Traefik logs, and add Google Search Console.

- This is the only option for which a German regulator describes in detail how to do without consent: [local log analysis, no external service, little data, no merging across devices](https://www.baden-wuerttemberg.datenschutz.de/faq-zu-cookies-und-tracking-2/) (LfDI Baden-Württemberg, section 3.1).
- It shows visits, referrers, browsers and rough numbers of mix starts and booking requests, as both reach the server.
- It misses page changes within the site, as these happen in the browser, and it has to filter out bots.
- Shorten IP addresses, keep the logs briefly, and describe this in the privacy policy.
- Search Console shows which Google searches lead to the site. It needs nothing on the site and covers no other traffic.

Cloudflare Web Analytics is not the choice, although it uses no cookies.
Its script reads loading times, address and referrer in the browser and sends them to Cloudflare.
The [European Data Protection Board](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en) counts such scripts as access to the device (paragraph 33), whether or not cookies are involved.
Consent is then needed unless an exemption applies, and the [German regulators](https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf) decline to grant one for audience measurement in general (paragraphs 87 to 92).

## Doing without the cookie banner

Replacing Google Analytics is not enough. Before the banner goes:

- **Session recording and profiling by Sentry**: switch off. The live site has no Sentry address configured, so neither runs today, but both would start with one. Plain error reports are easier to justify, as the regulators name error-free delivery as something a visitor may want.
- **Time zone cookie**: remove. Events show the time at the venue, so the visitor's time zone is not needed.
- **Captcha**: load it only on the booking page, once the visitor starts to fill in the form.
- **Playback position**: may stay, as it serves the player the visitor asked for. Store it only after play is pressed.

This is a reading of the regulators' guidance, not legal advice.

## What must survive

- German and English, with English at the root and German under `/de`.
- All mix links, `/events`, `/contact` and `/rider`.
- Share images, the sitemap with all mixes, and structured data. Add it for events and for cReal as an artist.
- Editing events and testimonials in Strapi.

## Accessibility and performance

- WCAG 2.2 AA, including text on photos and keyboard use of player and menu.
- `#ecc94b` belongs on dark backgrounds, or works as a surface with dark text on it.
- Respect reduced motion, and never start sound without a tap.
- The first screen loads quickly on a phone on mobile data, despite the large photo. No audio loads before play is pressed.

## States to design

- Home and Events: event running, event announced, nothing planned. The last is today's situation, so design it first.
- Player: closed, compact, expanded, loading, waiting for a tap, failed.
- Mix: with and without tracklist, without cover.
- Booking form: empty, invalid, sending, sent, failed. A failed form keeps its input.
- Lists that failed to load, and the page for unknown addresses.
- Long titles at a width of 360 px, such as "Gulaschprogrammiernacht".

## Content the design depends on

- **A landscape stage photo of at least 2400 px width.** This decides the first impression. The largest existing photo is portrait and shows cReal from behind, and the event photos are around 1000 px wide. Original files may be larger.
- The choice of credentials and highlights, and the line for the sound.
- The artist story.
- For the six own mixes: length, sound, cover, and a tracklist where known.
- In Strapi: a highlight mark and a mix link per event, and repeated festival entries turned into gigs.
- Permission of the photographers and of people who are recognizable.

## Later: only if there is demand

- A short video loop of a set for the first screen.
- A press kit with photos, artist story and logo.
- Social profiles, once it is decided which ones represent cReal.

## Deliberately left out

- QR codes at events with a page of their own. If one is ever printed, it should open the recording of that night, which needs no extra page.
- Prices: they depend on the occasion, and a wrong expectation costs more than a question.
- Accounts, comments and a blog: each needs steady care and impresses nobody.
