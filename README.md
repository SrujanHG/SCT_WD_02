# Interactive Stopwatch

## Description
This project is an online stopwatch built with HTML, CSS, and JavaScript. It provides an interactive timer that displays elapsed time in hours, minutes, seconds, and milliseconds. The stopwatch supports starting, pausing, resetting, and recording lap times, with lap times displayed in a list below the timer.

## Features
- **Start**: Begin or resume timing.
- **Pause**: Temporarily stop the timer while preserving the elapsed time.
- **Reset**: Stop timing and clear all elapsed and lap times.
- **Lap**: Record the current elapsed time as a lap and list it for review.

## How it Works
- The stopwatch uses the `setInterval` function to update elapsed time every 10 milliseconds.
- Elapsed time is calculated using the difference between the current time and a stored start time, adjusted for pauses.
- Time is formatted using JavaScript's `Date` object and UTC methods to present a `HH:MM:SS.mmm` format.
- Lap times are tracked in an array and dynamically rendered in the UI as a list.

## File Structure
- `index.html`: Defines the stopwatch display, control buttons, and lap list in HTML.
- `style.css`: Styles the stopwatch with layout, typography, and interactive button effects.
- `script.js`: Contains the JavaScript logic for timer control, formatting, and lap management.

## Usage
1. Open `index.html` in a web browser.
2. Use the buttons to control the stopwatch:
   - **Start** to begin or continue timing.
   - **Pause** to stop the timer temporarily.
   - **Reset** to clear the stopwatch and lap times.
   - **Lap** to capture the current elapsed time to the laps list.

- The `start()` function handles starting or resuming the stopwatch using timestamps.
- Laps are stored in an array and displayed dynamically by creating list items (`<li>` elements).
- Time formatting ensures a consistent and easy-to-read presentation with padded digits.

## License
This project is open source and available for modification and use.

---

Created as a simple, interactive JavaScript stopwatch demonstrating fundamental timing, DOM manipulation, and event handling techniques.

