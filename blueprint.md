# Lotto Number Recommendation Website

## Overview

This is a simple web application that generates and displays 6 random lotto numbers between 1 and 45. It features a modern design with support for both Light and Dark modes.

## Features

*   **Number Generation:** Generates 6 unique random numbers.
*   **Display:** Shows the generated numbers in a clear and visually appealing way.
*   **User Interaction:** A button to trigger the number generation.
*   **Theme Toggle:** Switch between Light Mode and Dark Mode for a better user experience.
*   **Persistence:** Saves the chosen theme in the browser's local storage.

## Design

*   **Layout:** Centered layout for easy viewing.
*   **Styling:** Modern and clean design with styled number balls and a button.
*   **Theming:** Adaptive color palette using CSS variables for seamless theme switching.

## Plan

1.  **`index.html`:** Create the basic HTML structure with a title, a container for the numbers, a "Generate" button, and a theme toggle switch.
2.  **`style.css`:** 
    *   Define CSS variables for colors (background, text, container, etc.).
    *   Style the elements for a clean and modern look.
    *   Add a `.dark-mode` class to override variable values.
    *   Ensure smooth transitions for color changes.
3.  **`main.js`:** 
    *   Implement the logic for generating and displaying the random numbers.
    *   Add event listeners for the theme toggle.
    *   Manage theme persistence using `localStorage`.
