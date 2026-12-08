# Password Generator

A compact, client-side password generator with an editorial layout and soft color schemes (`Linen`, `Mist`, and `Dusk`). Built with semantic HTML, CSS custom properties, and Web Crypto random generation.

## Features

- **Cryptographic Generation**: Uses `window.crypto.getRandomValues` (with `Math.random` fallback) to generate passwords locally in your browser.
- **Length Customization**: Adjust password length from 6 to 32 characters via the `−` / `+` stepper, direct numeric input, range slider, or quick-select ticks (`6`, `12`, `16`, `24`, `32`).
- **Character Options**: Toggle `Uppercase (ABC)`, `Lowercase (abc)`, `Numbers (123)`, and `Symbols (#$&)` with live password updates.
- **Password Strength Indicator**: Real-time strength bar and label (`Weak`, `Fair`, `Good`, `Strong`).
- **Password History**: Stores the last 5 generated passwords in `localStorage` with one-click copy and a `Clear` action.
- **Soft Color Schemes**: Switch between `Linen`, `Mist`, and `Dusk` palettes (persisted in `localStorage`, with optional `?theme=linen|mist|dusk` URL parameter).
- **Layout Stability**: Fixed-height history list and tabular numeric readouts prevent UI shifts during generation or theme changes.
- **Responsive & Accessible**: Adapts cleanly to desktop and mobile viewports with ARIA labels and keyboard-accessible controls.

## Screenshots

### Linen Theme
![Linen Theme](screenshots/linen-theme.png)

### Mist Theme
![Mist Theme](screenshots/mist-theme.png)

### Dusk Theme
![Dusk Theme](screenshots/dusk-theme.png)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/search4asraful/passwordGenerator.git
```

2. Navigate to the project directory:

```bash
cd passwordGenerator
```

3. Open `index.html` in your web browser.

## Usage

1. **Customize Password**: Set the length (`6`–`32`) using the stepper, slider, or quick ticks, and select which character sets to include.
2. **Generate & Copy**: Click **Generate Password** to create a new password and add it to **Password History**, then click **Copy** (or click any entry in **Password History**) to copy it to your clipboard.
3. **Switch Color Scheme**: Use the `Linen` / `Mist` / `Dusk` switcher at the top right.
4. **Clear History**: Click **Clear** in **Password History** to remove saved entries.

## Technologies Used

- **HTML5**: Semantic markup, SEO meta tags, Open Graph/Twitter cards, and JSON-LD structured data
- **CSS3**: Editorial layout with CSS custom properties, responsive grid, and zero-shift sizing
- **JavaScript (ES6+)**: `window.crypto.getRandomValues`, Clipboard API, and `localStorage` persistence
- **Google Fonts**: `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`
- **Font Awesome**: UI icons

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## Author

- Created by [Md Asraful Islam](https://www.facebook.com/search4asraful) — [GitHub](https://github.com/search4asraful)
