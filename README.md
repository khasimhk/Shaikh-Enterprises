# Shaikh Enterprises — website

Website for **Shaikh Enterprises**, a sign board and flex printing shop at Shaikh Complex, Bus Stand–Meenakshi Chowk Rd, Shahu Nagar, Vijayapura, Karnataka 586101.

It's a plain static site: HTML, CSS and one JavaScript file. There is no build step, no database and no server code. Upload the folder to any host and it works.

The design follows the Sarish Advertising site (knight-koder/sarish-advertising-marketing-website): serif display type, mono labels, ink and paper sections, pill buttons, the rolling-shutter hero with lit channel letters, the three-tap WhatsApp quote and the visiting card. It's re-coloured for a sign shop: sign red, radium yellow and LED glow.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: hero, the eight services, how an order goes, Google rating, FAQ, quick quote |
| `services.html` | One section per service: what it's for, and what to send for a quote |
| `contact.html` | Enquiry form (opens WhatsApp), visit details, map that loads on request |
| `404.html` | Not-found page |
| `css/style.css` | All styling. Colours and fonts are defined at the top (`:root`) |
| `js/main.js` | Menu, scroll reveals, quick-quote builder, form-to-WhatsApp, map loader |
| `images/` | Share image (`og-image.png`) and iPhone home-screen icon |
| `favicon.svg`, `site.webmanifest` | Browser tab and install icons |
| `robots.txt`, `sitemap.xml` | For search engines. Fill in the address with `set-site-url.sh` |
| `.htaccess` | Apache/cPanel only: 404 page, caching, compression |
| `set-site-url.sh` | Writes the live address into the files that need it |
| `signboard/` | The shop's own 10 × 3 ft board: print-ready PDF, PNG, and the editable `signboard.html`. Not part of the website upload. The home-page hero uses a web copy, `images/signboard.webp` |

## Going live on the subdomain

1. Create the subdomain in your hosting panel (for example `boards.shaikhenterprices.in`) and point it at an empty folder.
2. Set the address once:
   ```bash
   ./set-site-url.sh https://boards.shaikhenterprices.in
   ```
   This fills in `sitemap.xml` and `robots.txt`, and adds the canonical and share-image tags. WhatsApp and Facebook link previews need those to show the image. Running it again with a different address is safe.
3. Upload everything in this folder **except** `README.md`, `set-site-url.sh`, `.site-url` and the `signboard/` folder to the subdomain's root.
4. Check it: open the site on a phone, tap Call and WhatsApp, and send the link to yourself on WhatsApp to see the preview card.
5. In Google Search Console, add the subdomain and submit `sitemap.xml`.
6. In the Google Business Profile, set **Website** to the new address.

To preview locally first: `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## How enquiries arrive

Everything goes to **WhatsApp on +91 92422 31494** or a phone call. No form data is stored or emailed by the site.

- The quick-quote chips build a message like *"Hi Shaikh Enterprises, I'd like a quote for shop boards and LED boards, large size, this week."*
- Each service's "Ask for a quote" button prefills that service.
- The contact form puts the name, board type, size and message into one WhatsApp message.

## Changing details

The phone number, address and hours appear in all four pages. To change the phone number everywhere (run from this folder, with the new numbers in place of the examples):

```bash
sed -i 's/919242231494/91XXXXXXXXXX/g; s/92422 31494/XXXXX XXXXX/g' *.html js/main.js
```

For other text, search the `.html` files and edit directly.

## Please check before launch

These came from the Google Business Profile, or were left vague because the profile didn't say:

- [ ] **WhatsApp:** confirm WhatsApp is active on 092422 31494. Every quote button depends on it.
- [ ] **Hours:** the profile only said "Opens 9 AM Sun", so the site says *"Opens 9 AM, Sundays included"*. Add the closing time and any closed day if you want them shown.
- [ ] **Rating:** the site says **5.0 from 12 reviews**, as of December 2026. Update the number in `index.html` and `contact.html` as reviews grow (search for `12 reviews`).
- [ ] **How an order goes:** step 2 says customers see the layout and price before anything is made, and step 3 says fitting is available on request. Change these if they don't match how the shop works.
- [ ] **Email / Instagram / Facebook:** none were given, so none are shown. Send them and they can go in the footer.

## Photos

There are no photos of real work yet. Each service is drawn as an animated CSS model of that kind of board (sign on posts, radium text catching headlights, LED dot-matrix and so on), so nothing on the site passes off stock photos as the shop's own work.

Real photos of finished boards are the biggest improvement available. Send 10–20 clear photos (shop fronts, LED boards at night, name plates, banners) and they can replace the CSS models or go in a "Recent work" gallery.
