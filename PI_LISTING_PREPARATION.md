# Pi Ecosystem Listing — Preparation & Submission Guide

**App:** Pi Tic-Tac-Toe  
**Live URL:** https://thiimoo.github.io/pi-tic-tac-toe/  
**Hosting:** GitHub Pages (public HTTPS)  
**Stage:** Staging (until approved and listed)

---

## 1. Pre-submission checklist

Complete these before submitting the listing in Pi Developers:

- [ ] Pi Developer account registered and terms accepted (run `whoami` in your terminal or use https://developers.minepi.com)
- [ ] App registered in Pi Developers and you have the **Pi App ID**
- [ ] Domain ownership verified (Pi provides a `validation_key` — add it to your GitHub Pages repo / DNS as instructed; never commit it)
- [ ] `YOUR_PI_APP_ID` replaced with your real App ID in `index.html`
- [ ] `YOUR_APP.pinet.com` replaced with your assigned `.pinet.com` subdomain in `index.html`
- [ ] Firebase config + VAPID key replaced with real values in `index.html` and `firebase-messaging-sw.js`
- [ ] Privacy policy hosted (see `privacy-policy.md`) and linked from the app
- [ ] Terms of service hosted (see `terms-of-service.md`) and linked from the app
- [ ] App icon + screenshots prepared (see §3)
- [ ] Tested in Pi Browser end-to-end: sign-in, room creation (1 Test-Pi payment), cancellation/refund, turn notifications, deep-link open

> **Security:** Never put `PI_NETWORK_API_KEY` or `validation_key` in client code, never commit them, and never share them in chat. You enter `PI_NETWORK_API_KEY` yourself in the Pi Developers dashboard / server secret manager. `validation_key` comes only from `verify_app_url_ownership` and is used only for domain verification.

---

## 2. Draft listing content (copy into Pi Developers)

| Field | Value |
|-------|-------|
| App name | Pi Tic-Tac-Toe |
| Category | Games |
| App URL | https://thiimoo.github.io/pi-tic-tac-toe/ |
| Privacy policy URL | https://thiimoo.github.io/pi-tic-tac-toe/privacy-policy |
| Terms of service URL | https://thiimoo.github.io/pi-tic-tac-toe/terms-of-service |
| Support email | (your email) |
| Short description | Real-time multiplayer tic-tac-toe with Pi Network sign-in, Test-Pi payments, and turn notifications. |
| Full description | Pi Tic-Tac-Toe is a mobile-friendly, real-time multiplayer tic-tac-toe game built for the Pi Ecosystem. Sign in with Pi Network, create or join game rooms, invite friends with .pinet.com deep links that open in Pi Browser, and get notified when it's your turn — even when offline. Creating a room costs 1 Test-Pi; creators can cancel and receive a full refund before an opponent joins. |
| Key features | • Sign in with Pi Network<br>• Real-time multiplayer rooms<br>• Create room for 1 Test-Pi (refundable on cancel)<br>• .pinet.com invitation deep links<br>• Offline turn notifications via Pi Notifications |
| Platform | Web (Pi Browser compatible) |
| Pricing | Free to play; 1 Test-Pi to create a room |

> Replace "(your email)" with your actual support contact before submitting.

---

## 3. Required assets

Prepare these and upload them in the Pi Developers listing form:

- **App icon:** PNG, recommended 512×512 px (square), Pi-themed
- **Screenshots:** 3–5 screenshots showing (a) Pi sign-in screen, (b) lobby with room list, (c) in-game board, (d) notification/deep-link invite
- **Feature graphic (optional):** 1024×500 px banner for the listing

Take screenshots from https://thiimoo.github.io/pi-tic-tac-toe/ opened in Pi Browser or a mobile viewport.

---

## 4. Submission steps (you perform these in Pi Developers)

1. Log in to https://developers.minepi.com with your Pi Developer account.
2. Confirm your app exists (run `list_apps` via MCP or check the dashboard). If not, create it as a **Staging** app.
3. Complete domain ownership verification for `thiimoo.github.io` using the `validation_key` Pi provides (add the verification file/DNS record Pi instructs; then run `verify_app_url_ownership`).
4. Fill in the listing form with the content from §2 and upload assets from §3.
5. Set the app URL to https://thiimoo.github.io/pi-tic-tac-toe/
6. Submit the listing for review.
7. Await Pi Network review approval. Once approved, the app can move from Staging toward Production/Listed per Pi's app lifecycle.

---

## 5. Files in this repo

- `privacy-policy.md` — draft privacy policy to host at `/privacy-policy`
- `terms-of-service.md` — draft terms of service to host at `/terms-of-service`
- `index.html` — the app (replace `YOUR_PI_APP_ID` and `YOUR_APP.pinet.com` before listing)

---

## 6. What I cannot do from this session

- MCP calls (`whoami`, `list_apps`, `create_app`, `verify_app_url_ownership`, listing submission) are not available in this agent session.
- I cannot generate or enter your `PI_NETWORK_API_KEY` or `validation_key` — you do that in the Pi Developers dashboard yourself.
- I cannot click "Submit for review" — that's your action in the Pi Developers UI.

Once you've completed the dashboard steps and have your App ID, come back and I can help update the placeholders, host the legal pages, and push the final version.
