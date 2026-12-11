# Corel Cyber Café

Responsive Vite website for a walk-in cyber café. The site includes a service directory, expandable other-services list, searchable downloads page, local quick-help chatbot and floating WhatsApp/email contact options.

## Run locally

1. Install Node.js (20.19+ or 22.12+).
2. Run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to prepare the `dist` folder for hosting.

The main site is `index.html`; the separate downloads hub is `downloads.html`.

## Set the real contact details

Edit `src/contact.js` before publishing:

- `WHATSAPP_NUMBER`: international digits only (no `+`, spaces or punctuation), for example `2547XXXXXXXX`.
- `CONTACT_EMAIL`: the café's monitored email address.

The downloads hub points to publisher/service websites. Add café-provided files there if you want direct local downloads.
