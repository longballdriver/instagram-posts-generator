# Hobby Ag Farm – "Order Now" campaign

Goal: send people from Instagram and Facebook to **hobbyag.com/store** to order online.

## Files

| File | Use |
|---|---|
| `slide-1.png` … `slide-5.png` | Feed carousel, 1080×1350. Post all 5 together, in order, on Instagram **and** Facebook. |
| `story.png` | Instagram/Facebook Story, 1080×1920. Add a **Link sticker** (see below). |
| `story-guide.png` | Shows where the Link sticker goes. Don't post this one. |
| `qr-store.svg` | QR code for the store. Also useful on flyers, egg cartons and the farm-store counter. |
| `post.html` + `render.js` | Source. Edit the text or swap a photo in `photos/`, then run `node render.js`. |

## Tracking links (UTM)

Use these so Google Analytics or the store's reports show which channel brought in each order:

- Instagram bio / Linktree: `https://hobbyag.com/store?utm_source=instagram&utm_medium=social&utm_campaign=order_now`
- Instagram Story link sticker: `https://hobbyag.com/store?utm_source=instagram&utm_medium=story&utm_campaign=order_now`
- Facebook post: `https://hobbyag.com/store?utm_source=facebook&utm_medium=social&utm_campaign=order_now`
- QR code (already encoded in `qr-store.svg`): `https://hobbyag.com/store?utm_source=instagram&utm_medium=qr&utm_campaign=order_now`

> Before posting, open each link once to make sure `hobbyag.com/store` is the right ordering page.

## How the "Order Now" button actually works on each platform

Links in Instagram feed captions **are not clickable**. The tappable paths are:

1. **Instagram bio link (required).** Profile → Edit profile → Links → Add external link → paste the Instagram bio URL above. Title: `🛒 Order Now`. Every slide says "Link in bio".
2. **Instagram Story Link sticker (most direct tap).** Upload `story.png` → sticker icon → **Link** → paste the story URL → set the sticker text to `ORDER NOW` → place it over the empty area at the bottom (see `story-guide.png`). Then add the Story to a Highlight called **"Order"** so it stays on the profile.
3. **Instagram profile action button.** Business/Creator profile → Edit profile → Action buttons → **Order food** (if offered) or **Book now/Reserve** pointing to the website. Availability varies by account and region.
4. **Facebook post.** Links in Facebook captions **are** clickable, so the Facebook caption below includes the direct link.
5. **Facebook Page button.** Page → Edit **Add button** → **Shop on website** (or **Order food**) → `https://hobbyag.com/store?utm_source=facebook&utm_medium=page_button&utm_campaign=order_now`.
6. **Optional: Meta ad.** Boost the carousel with the **Shop Now / Order Now** call-to-action button and the Facebook UTM link. This is the only way to get a real tappable button on a feed post.

---

## Instagram caption

```
Real food, raised right. 🌾 Now just a tap away.

Stock up on farm-fresh food from Lykens Valley. Order online, then pick it up at the farm or get it delivered 🚚

🐄 100% grass-fed beef
🥛 Raw A2 milk from our neighboring Amish family dairy
🧀 Raw A2 yogurt & artisan cheeses
🥚 Corn- & soy-free pastured eggs
🐓 Pastured chicken & 🐖 pastured pork
No hormones. No antibiotics.

🛒 ORDER NOW → tap the link in our bio (@hobbyag.pa)

📦 Farm pickup: Mon 3–7 PM · Tue 8 AM–7 PM
🏡 On-farm store: Mon–Sat 8 AM–6 PM
📍 134 Short Lane, Lykens, PA

Save this post 📌 for your next grocery run, and tag a friend who'd love real raw milk!

#HobbyAgFarm #LykensPA #LykensValley #GrassFedBeef #RawMilk #A2Milk #PasturedEggs #PastureRaised #RegenerativeFarming #ShopLocal #EatLocal #FarmToTable #DauphinCounty #PennsylvaniaFarm #RealFood
```

## Facebook caption (with clickable link)

```
Real food, raised right. 🌾 Order online in minutes 👉 https://hobbyag.com/store?utm_source=facebook&utm_medium=social&utm_campaign=order_now

🐄 100% grass-fed beef
🥛 Raw A2 milk, yogurt & artisan cheese
🥚 Corn- & soy-free pastured eggs
🐓 Pastured chicken & 🐖 pork
No hormones. No antibiotics.

Pick up at the farm (Mon 3–7 PM, Tue 8 AM–7 PM), choose local pickup, or get home delivery.
On-farm store open Mon–Sat 8 AM–6 PM · 134 Short Lane, Lykens, PA · 717-805-9815

🛒 ORDER NOW: https://hobbyag.com/store?utm_source=facebook&utm_medium=social&utm_campaign=order_now
```

## Story text (optional overlay / second frame)

```
New here? 👋 Grass-fed beef, raw A2 milk & pastured eggs, ordered online and ready for pickup or delivery. Tap ORDER NOW 👇
```

---

## Photos

The photos in `photos/` are **stock images from Unsplash** (Unsplash License: free for commercial use, no attribution required). They are **not** photos of Hobby Ag Farm. Replace them with the farm's own photos whenever possible. Real photos of the herd, the store and the milk build far more trust. To swap one, save the new photo under the same filename and run `node render.js`.

| File | Unsplash image ID |
|---|---|
| `cattle-sunset.jpg` | photo-1500595046743-cd271d694d30 |
| `steaks.jpg` | photo-1603048297172-c92544798d5a |
| `milk-pour.jpg` | photo-1550583724-b2692b85b150 |
| `eggs-straw.jpg` | photo-1598965675045-45c5e72c7d05 |
| `hens.jpg` | photo-1548550023-2bdb3c5beed7 |
| `piglet.jpg` | photo-1516467508483-a7212febe31a |
| `field-sunrise.jpg` | photo-1500382017468-9049fed747ef |

Farm details (hours, pickup times, products, address) come from public listings and search results. hobbyag.com couldn't be loaded directly when these were made, so confirm the details with the farm before posting.
