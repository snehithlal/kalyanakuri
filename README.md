# Kalyanakuri · കല്യാണക്കുറി

A collection of 22 wedding invitation website designs, with a dashboard to browse them and a live demo of each. Made mostly with Kerala weddings in mind.

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # open the address it prints, usually http://localhost:5173
npm run build      # type-check and build into dist/
npm run preview    # serve the built site
```

`dist/` is a plain static site, so it can go on any free static host.

### Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (once).
3. Push to `main` (or run the workflow from the Actions tab). The address is `https://<your-username>.github.io/<repository-name>/`.

The site uses relative paths and `#/` routes, so it works under that sub-folder with no extra setup, and with a custom domain too.

## Pages

| Address | What it shows |
| --- | --- |
| `#/` | Dashboard: all designs, wedding-type filters, search |
| `#/demo/<design>` | One design in a phone frame, with a form to try your own names, date and venue |
| `#/preview/<design>` | The invitation on its own, as a guest would see it |

Preview links accept `t` (hindu, muslim, christian, modern), `s` (both, wedding, reception), `g` and `b` (names), `d` (YYYY-MM-DD), `v` (venue) and `open=1` (skip the opening).

### Wedding, reception, or both

Every design supports all three guest lists. Each event in `src/data/samples.ts` has a `kind` (`pre`, `wedding` or `reception`), and `applyScope()` in `src/lib/scope.ts` decides what a guest sees:

| `s=` | Shows | Wording |
| --- | --- | --- |
| `both` | every event | wedding wording |
| `wedding` | the eve and the ceremony, no reception | wedding wording |
| `reception` | the reception only (Walima for the Muslim sample) | `receptionWords` (blessing, invite line, closing), and "are celebrating their reception" |

So one couple can send the wedding link to close family and the reception link to everyone else. Same design, same names, different `s`. On the demo page this is the **Invited to** list. Designs built around a party (Curtain Stage, Premiere Night, Story Taps, Starlight) open as reception-only by default. Words that change with the occasion live in `words()` in `src/lib/scope.ts`; use it instead of writing "wedding" into a design.

## The designs

| Design | Opening | Suits |
| --- | --- | --- |
| Curtain Stage | Stage curtains part under a spotlight | Evening reception |
| Wax Seal | Tap the seal, the envelope opens (maroon, olive, emerald) | Any wedding |
| Kasavu | Light the nilavilakku, the gold-bordered drape parts | Hindu muhurtham |
| Malabar Nikah | Lattice screens slide apart | Nikah and Walima |
| Stained Glass | Glass panes fly into a rose window | Church wedding |
| Temple Doors | Carved doors swing open | Temple wedding |
| Palm Leaf | Untie the cord, the manuscript fans out | Traditional families |
| Backwater Journey | Mist clears over the water | Lakeside venue |
| Monsoon | Wipe the fogged window | Monsoon wedding |
| Sadya Leaf | A banana leaf rolls out; tap the dishes | Playful family wedding |
| Gold Scratch | Scratch the foil to find the date | Save the date |
| Love Storybook | A book opens; turn the pages | Long love story |
| Boarding Pass | Tear off the stub | Guests flying in |
| Premiere Night | Film countdown | Film lovers |
| The Wedding Times | A newspaper spins into view | Witty couples |
| Story Taps | Full-screen stories, one tap at a time | Phone-first friends |
| Starlight | Stars join into the initials | Night reception |
| Quiet Editorial | Large type fades in | Minimal taste |
| Lilac Arch | Tap the gold seal, the flap lifts and petals burst | Soft, modern couples |
| Marigold Garden | Envelope with pressed botanicals and a maroon wax seal | A warm Kerala wedding |
| Eucalyptus Pearl | Green envelope with white roses and a champagne seal | Garden and church weddings |
| Emerald Clifftop | Ivory envelope with an emerald seal on a night-green stage | Evening and nikah-style celebrations |

The last four are based on the look of earlier invitation sites in this folder: Lilac Arch on the purple arch-photo invitation, and Marigold Garden, Eucalyptus Pearl and Emerald Clifftop on the three React sites (maroon and marigold, eucalyptus and pearl, emerald and gold). The three share one layout, `garden.tsx`, with a colour theme each. Only the layout, colours and fonts were rebuilt. The names, dates, venues and photos are new made-up samples.

## Where things live

```
src/data/       invitation data shape and the made-up sample weddings
src/shared/     countdown, calendar, directions, QR code, gallery, RSVP, opening screen, scratch layer
src/designs/    one .tsx and one .css per design; registry.ts lists them
                (garden.tsx is the shared layout behind Marigold Garden, Eucalyptus Pearl and Emerald Clifftop)
src/art/        original SVG artwork, including the placeholder "photos"
src/dashboard/  dashboard and demo page
public/thumbs/  dashboard thumbnails
scripts/        screenshot and thumbnail scripts (optional, need Python with Playwright and Pillow)
```

**Add a design:** create `src/designs/my-design.tsx` (and `.css`) with a default component that takes `{ invite }`, then add an entry to `registry.ts`.

**Refresh thumbnails** after changing a design, with `npm run preview` running:

```bash
python3 scripts/shoot.py http://localhost:4173 /tmp/shots
python3 scripts/thumbs.py /tmp/shots
```

## Making a real invitation today

Edit the matching entry in `src/data/samples.ts` (names, families, events, story, `rsvpPhone`), put photos in `public/` and list them in `photos`. Then share the `#/preview/<design>` address of your hosted build. Note that this build includes the dashboard and every design.

The sample RSVP number is a dummy. Replace it before sharing anything.

## Not built yet

- Saving a couple's own invitation, and a full editor with photo upload
- A private edit link for the customer, and publishing at `/their-names`
- ZIP download of a single invitation
- WhatsApp link previews and free hosting setup
- Music

All names, venues and pictures in the demos are made up.
