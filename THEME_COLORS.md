# Makeup Studio - Theme Color Options

Here are different theme color schemes you can use. To apply any theme, replace the color codes in `style.css`.

## Current Theme: Purple Luxury ✨
**Primary**: #9d4edd (Purple)
**Secondary**: #c77dff (Light Purple)
**RGBA Primary**: rgba(157, 78, 221, ...)
**RGBA Secondary**: rgba(199, 125, 255, ...)

### Use in CSS:
```css
/* Header gradients */
background: linear-gradient(135deg, rgba(20, 10, 40, 0.9), rgba(157, 78, 221, 0.1));
box-shadow: 0 0 20px rgba(157, 78, 221, 0.3);
border-bottom: 1px solid rgba(157, 78, 221, 0.2);

/* Logo and accents */
background: linear-gradient(135deg, #9d4edd, #c77dff);
color: #9d4edd;
box-shadow: 0 0 20px rgba(157, 78, 221, 0.6);
```

---

## Theme Option 1: Teal Elegance 🌊
**Primary**: #06b6d4 (Teal)
**Secondary**: #22d3ee (Cyan)
**RGBA Primary**: rgba(6, 182, 212, ...)
**RGBA Secondary**: rgba(34, 211, 238, ...)

Replace all instances of:
- `#e91e63` → `#06b6d4`
- `#ff69b4` → `#22d3ee`
- `rgba(233, 30, 99` → `rgba(6, 182, 212`
- `rgba(255, 105, 180` → `rgba(34, 211, 238`

---

## Theme Option 2: Golden Glamour ✨
**Primary**: #d4af37 (Gold)
**Secondary**: #ffd700 (Bright Gold)
**RGBA Primary**: rgba(212, 175, 55, ...)
**RGBA Secondary**: rgba(255, 215, 0, ...)

Replace all instances of:
- `#e91e63` → `#d4af37`
- `#ff69b4` → `#ffd700`
- `rgba(233, 30, 99` → `rgba(212, 175, 55`
- `rgba(255, 105, 180` → `rgba(255, 215, 0`

---

## Theme Option 3: Coral Sunset 🌅
**Primary**: #ff6b6b (Coral Red)
**Secondary**: #ffa07a (Light Salmon)
**RGBA Primary**: rgba(255, 107, 107, ...)
**RGBA Secondary**: rgba(255, 160, 122, ...)

Replace all instances of:
- `#e91e63` → `#ff6b6b`
- `#ff69b4` → `#ffa07a`
- `rgba(233, 30, 99` → `rgba(255, 107, 107`
- `rgba(255, 105, 180` → `rgba(255, 160, 122`

---

## Theme Option 4: Emerald Dream 💚
**Primary**: #10b981 (Emerald)
**Secondary**: #34d399 (Light Green)
**RGBA Primary**: rgba(16, 185, 129, ...)
**RGBA Secondary**: rgba(52, 211, 153, ...)

Replace all instances of:
- `#e91e63` → `#10b981`
- `#ff69b4` → `#34d399`
- `rgba(233, 30, 99` → `rgba(16, 185, 129`
- `rgba(255, 105, 180` → `rgba(52, 211, 153`

---

## Theme Option 5: Sapphire Blue 💎
**Primary**: #3b82f6 (Blue)
**Secondary**: #60a5fa (Sky Blue)
**RGBA Primary**: rgba(59, 130, 246, ...)
**RGBA Secondary**: rgba(96, 165, 250, ...)

Replace all instances of:
- `#e91e63` → `#3b82f6`
- `#ff69b4` → `#60a5fa`
- `rgba(233, 30, 99` → `rgba(59, 130, 246`
- `rgba(255, 105, 180` → `rgba(96, 165, 250`

---

## Quick Color Swap Instructions:

1. Open `style.css` in your editor
2. Use **Find & Replace** (Ctrl+H):
   - Find: `#e91e63`
   - Replace with: `[Primary Color]`
3. Use **Find & Replace** again:
   - Find: `#ff69b4`
   - Replace with: `[Secondary Color]`
4. Use **Find & Replace** for RGBA values:
   - Find: `rgba(233, 30, 99`
   - Replace with: `rgba([R], [G], [B]`
5. Use **Find & Replace** for light RGBA:
   - Find: `rgba(255, 105, 180`
   - Replace with: `rgba([R], [G], [B]`

---

## Need Help?
To switch themes easily, you can also use these search patterns:
- Search for `233, 30, 99` to find all RGB components of primary pink
- Search for `255, 105, 180` to find all RGB components of secondary pink

All primary accent colors appear in borders, buttons, gradients, and hover effects!
