# Markezo

**Your whole bazaar, in one place.**
Markezo is a single-page online bazaar for local shops in Muzaffargarh, Pakistan. Browse each shop's store, see products, prices and the exact location, then message the shop on WhatsApp with your request already typed.

> Designed & built by **Shahzaib Arshad Khagga**

![Home](docs/home.jpg)

## Features
- 11 branded shop pages, each coloured from its own logo
- Product cards with photos, prices, search inside a shop and jump-to-section chips
- Photo viewer (lightbox) with "Add to list" and "Ask on WhatsApp"
- Request list that builds a ready-typed WhatsApp message per shop (saved on the device)
- Marky, a helper that answers questions about shops, prices, delivery and phone numbers (English and Roman Urdu, no server)
- Light and dark theme, mobile first, keyboard and screen-reader friendly
- SEO basics: titles, descriptions, Open Graph tags and structured data per shop
- One self-contained file, no backend, no build step

| Ali Tailor's | Warda Drink Corner |
|---|---|
| ![Ali Tailor's](docs/shop-ali-tailors.jpg) | ![Warda Drink Corner](docs/shop-warda.jpg) |


## New: every shop tells its own story
Each shop page opens with a scroll-driven story, in the style of a premium product page: as you scroll, the shop's signature scene builds up step by step and the colours change.

| Shop | Scene |
|---|---|
| Mama's Bake | a cake is baked layer by layer, frosted and topped |
| Khan Food Point | paratha chana, fresh dairy, ghee and honey |
| Khan Karyana Store | a basket fills with ata, sugar, oil, spices and soap |
| Smoke Bar (18+) | flavour bottles and drifting clouds |
| Warda Drink Corner | a cold drink is poured, iced and served with chips |
| Ali Tailor's | a waistcoat is measured, cut and stitched |
| Shade's Beauty Parlour | mirror lights, makeup, lipstick and nails |
| Kashmiri Tuition Center | books, writing and a graduation cap |
| Al-Nasir Homeo Clinic | leaf, dropper bottle, 12-hour doctor and heartbeat |
| Hashmi Electronics | a TV powers on and speakers play |
| Al-Khair Pharmacy | medicine, pills and delivery |

![Mama's Bake story](docs/story-mamas-bake.jpg)
![Ali Tailor's story](docs/story-ali-tailors.jpg)

### Marky, a different bot for every shop
Marky changes outfit and voice in each store (baker bot, tailor bot, teacher bot and so on) and answers with that shop's facts. On the home page, tap **Take a shop tour** and Marky walks you through all 11 stores, one stop at a time.

![Marky bots](docs/bots.jpg)

Animations respect the "reduce motion" setting of the device.


## Motion and polish
- **Intro**: a short logo reveal on the first visit of a session (skipped on repeat visits and when "reduce motion" is on).
- **Hero**: floating colour blobs, a cursor spotlight, word-by-word headline, count-up stats and a shop ticker.
- **Explore the bazaar**: a swipeable strip of animated mini scenes, one per shop.
- **Scroll reveals** for sections, cards and products; **3D tilt and shine** on store cards; page transitions.
- **Micro-interactions**: button ripples, a flying "+1" to the request list with a badge bump, confetti when a request is sent, animated progress bar and header.
- Off-screen animations pause automatically to save battery.

![Explore the bazaar](docs/explore.jpg)
![Intro](docs/intro.jpg)

## Performance
- Product photos are stored as compact WebP and only parsed when a shop that needs them is opened.
- Single file, no build step, no backend. About 1.9 MB in total, mostly images.


## Marky chat assistant (optional Gemini AI)
Marky is a chat widget with a themed avatar for every shop, quick-reply chips, typing indicator, voice read-out and a shop tour. It answers from the shop data built into the page. To let **Google Gemini** answer instead:

1. Create a key at https://aistudio.google.com/apikey
2. **Restrict the key to your site** (Google Cloud Console > Credentials > the key > Application restrictions: Websites > add your site address), because anything in a static page is public.
3. Put it in `index.html`: `var CONFIG={ ... geminiKey:"YOUR_KEY", geminiModel:"gemini-2.5-flash" };`

If the key is empty or Gemini is unreachable, Marky automatically falls back to the built-in answers.

## Run it
Open `index.html` in any modern browser. To host it for free, enable **GitHub Pages** (Settings > Pages > Deploy from branch > `main` / root).

## Configure
At the top of the script in `index.html`:

```js
var CONFIG={ownerPhone:""}; // e.g. "923001234567" to show the "List your shop" button
```

## Image credits and notes
- Shop logos belong to the respective shops.
- Some product and design-idea photos are reference or placeholder images collected from the web and are **not** the shops' own work. Product pictures for Warda Drink Corner are original illustrations. Please replace placeholder photos with the shops' own photos before any commercial use.
- Prices are given by the shops and can change; each shop confirms the final price on WhatsApp.

## License
All rights reserved by the authors unless a license file is added.
