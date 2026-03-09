# 🎂 Birthday Greeting Card — VS Code Project

A beautiful animated birthday greeting card with intro screen, background music, confetti, and mobile swipe support.

---

## 📁 Project Structure

```
birthday-project/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All styles & animations
├── js/
│   ├── greetings.js    ← ✏️  Edit greetings here!
│   ├── app.js          ← Main logic (render, navigate, swipe)
│   ├── music.js        ← Web Audio API background music
│   ├── confetti.js     ← Confetti animation
│   ├── stars.js        ← Twinkling star background
│   ├── cursor.js       ← Custom glowing cursor
│   └── petals.js       ← Falling petals on intro screen
└── README.md
```

---

## 🚀 Getting Started in VS Code

### Option 1 — Live Server (Recommended)
1. Open VS Code
2. Install the **Live Server** extension by Ritwick Dey
   - Go to Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`)
   - Search: `Live Server`
   - Click Install
3. Open the `birthday-project` folder in VS Code
4. Right-click `index.html` → **"Open with Live Server"**
5. It opens at `http://127.0.0.1:5500` 🎉

### Option 2 — Direct File Open
- Just double-click `index.html` to open in your browser
- ⚠️ Note: Background music requires a browser interaction (the "Open Your Gift" button click) due to browser autoplay policies — this works fine

---

## ✏️ How to Customize

### Change Greetings
Open `js/greetings.js` — add, remove or edit any greeting:
```js
{
  emoji: "🌸",
  text: "Your custom message here! 💖"
},
```

### Change Colors
Open `css/style.css` and edit the CSS variables at the top:
```css
:root {
  --rose:  #ff4e8e;   /* Pink accent */
  --gold:  #f5c97a;   /* Gold accent */
  --lilac: #c084fc;   /* Purple accent */
  --dark:  #0d0010;   /* Background */
}
```

### Change the Melody
Open `js/music.js` and edit the `melody` array (Hz frequencies):
```js
const melody = [523.25, 587.33, 659.25, ...];
```

---

## 📱 Mobile Features
- Touch swipe left/right to browse greetings
- Fully responsive layout using `clamp()` fluid typography
- Custom cursor hidden on touch devices
- Safe area insets for iPhone notch support

---

## 🌐 Browser Support
Works in all modern browsers: Chrome, Firefox, Safari, Edge.
No build tools, no dependencies, no npm needed!
