# Rohit Bokam – Portfolio

Responsive static portfolio featuring projects, experience, credentials, publications and contact links. No build step is required.

- [Open the live portfolio](https://rohitbokam.github.io/Portfolio/)
- [Credentials section](https://rohitbokam.github.io/Portfolio/#credentials)
- [Credly profile](https://www.credly.com/users/rohit-bokam)

## Run locally

Open `index.html` in a browser, or serve the repository root with `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/. Stop the server with Ctrl+C.

## Maintain content

- `index.html`: page structure, experience, test scores and credentials links.
- `css/style.css`: responsive layout, typography and visual styling.
- `js/script.js`: project cards (array `P`), certification cards (array `C`) and interactive animations.
- `media/`: project demonstrations and media assets.
- `favicon.svg` and `favicon.png`: site icons.

When adding a certification, use its original issuer's verification URL if available, keep the issuer name accurate, and confirm the link opens before publishing. Credly is a separate public badge profile; the selected cards are not an exhaustive list.

## Smoke checks

1. Open the portfolio and navigate to Credentials.
2. Check that the Credly button opens the badge profile in a new tab.
3. Confirm individual certification cards still open their original issuer pages.
4. Test a narrow mobile viewport and confirm the text, links and cards remain readable.
5. With JavaScript disabled, verify that the direct Credly link still appears and the fallback message is present.

These are manual checks for a future reviewer, not a claim that every external credential is independently revalidated on each revision.
