# Sticky Header UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded **STICKY HEADER UI UPGRADE** video.

## Recreated components

### Basic Sticky Header
- Brand: @ DesignCodeWithAV.
- Navigation: Home, About, Services, Work, Contact.
- Teal active link underline and teal Get Started button.
- Header sticks to the top of its scrollable preview.

### Premium Sticky Header
- Brand with purple gradient @ logo.
- Navigation: Home, About, Services, Work, Blog, Contact.
- Purple pill active navigation item.
- Purple gradient Get Started CTA with arrow.
- White translucent header, rounded border and soft shadow.
- Sticky offset from the top of the preview.
- Active navigation updates as the preview scrolls.

Both previews are independently scrollable. Scroll inside each preview (not the whole page) to test sticky positioning and navigation states.

## Source code visible in the video

The HTML code panel shows the premium header wrapper, logo, nav and active Home link. The CSS panel visibly includes these properties:

```css
.premium-header {
  position: sticky;
  top: 20px;
  width: calc(100% - 50px);
  height: 70px;
  margin: 0 auto;
  padding: 0 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, .92);
  border: 1px solid #e8e8f8;
  border-radius: 18px;
}
```

The recording's code panels are small; only legible portions are transcribed. Remaining source is reconstructed to reproduce the two headers, sticky behavior, scrollable previews and active navigation. It is not a byte-for-byte extraction of the creator's complete original source.

## Run

No dependencies or build step required. Extract the ZIP and open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Structure

```text
sticky-header-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
