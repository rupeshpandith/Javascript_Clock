# JavaScript Clock

A minimal analog/digital clock that displays the current time and updates in real time using vanilla JavaScript, HTML, and CSS.

## Features
- Smoothly moving hands (hour, minute, second) created with CSS transforms.
- Digital time readout that mirrors the analog state.
- Responsive layout that keeps the clock centered in the viewport.

## Getting Started
1. Open `index.html` in any modern browser. No build step or server is required.
2. The script in `app.js` reads the system clock and updates the DOM every second.
3. Styles in `style.css` keep the clock layout centered and animated.

## Project Structure
```
javascript_Clock/
├── index.html   # Markup for the clock face and digital display
├── style.css    # Visual styling and animation for the analog clock
├── app.js       # Logic that calculates time values and rotates the hands
```

## Customization Ideas
- Swap the analog clock for a digital-only layout by hiding the hands in CSS.
- Add timezone support by offsetting the `Date` object used in `app.js`.
- Theme the clock (dark/light) by adjusting CSS variables or background gradients.
