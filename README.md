# Corel Cyber Café

Responsive Vite website for a walk-in cyber café. The site includes a service directory, expandable other-services list, searchable downloads page, local quick-help chatbot and floating WhatsApp/email contact options.

## Run locally

1. Install Node.js (20.19+ or 22.12+).
2. Run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to prepare the `dist` folder for hosting.

The main site is `index.html`; online cyber services are listed at `online-services.html`, and the downloads hub is `downloads.html`. Online cyber assistance is presented as available 24/7, with the physical cyber located in Nairobi.

## Set the real contact details

Edit `src/contact.js` before publishing:

- `WHATSAPP_NUMBER`: international digits only (no `+`, spaces or punctuation), for example `2547XXXXXXXX`.
- `CONTACT_EMAIL`: the café's monitored email address.
- `MAPS_URL`: the Google Maps directions link used by the Nairobi location card.

The downloads hub points to publisher/service websites. Add café-provided files there if you want direct local downloads.


