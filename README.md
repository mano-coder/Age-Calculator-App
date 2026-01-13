# Frontend Mentor - Age calculator app solution

This is a solution to the [Age calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View an age in years, months, and days after submitting a valid date through the form.
- Receive validation errors if:
  - Any field is empty when the form is submitted.
  - The day number is not between 1-31.
  - The month number is not between 1-12.
  - The year is in the future.
  - The date is invalid e.g. 31/04/1991 (there are 30 days in April).
- View the optimal layout for the interface depending on their device's screen size.
- See hover and focus states for all interactive elements on the page.

### Screenshot

![](./assets/images/screenshot.png)

### Links

- Solution URL: [Add your GitHub repository URL here]
- Live Site URL: [Add your live site URL here, e.g., GitHub Pages or Vercel]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript (Date API)

### What I learned

This project was an excellent exercise in handling JavaScript Date logic. I learned that the `Date` object automatically "rolls over" invalid dates (for example, April 31st becomes May 1st). To solve this, I implemented a check to compare the input month with the resulting Date object's month.

I am particularly proud of the mathematical logic used to calculate the exact age by "borrowing" days from the previous month when the current day is less than the birth day:

```js
if (days < 0) {
  months--;
  // Setting day to 0 returns the last day of the previous month
  let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
  days += lastMonth.getDate();
}

On the CSS side, I used `clamp()` to ensure the large typography scales gracefully on mobile devices:

CSS

```

#results h1 {
font-size: clamp(4rem, 12vw, 6rem);
font-weight: 800;
font-style: italic;
line-height: 1.1;
}

```

### Continued development

In future projects, I plan to focus on:

-   **Animations**: Implementing the bonus requirement of animating the numbers from zero.

-   **Form Accessibility**: Using `aria-live` and `role="alert"` to make sure validation errors are read by screen readers.

-   **Unit Testing**: Writing automated tests for the date calculation logic to cover leap years and edge cases more efficiently.

### Useful resources

-   [MDN Date Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) - This helped me understand how months are 0-indexed in JavaScript.

-   [CSS-Tricks Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - A great refresher for centering the submit button on mobile.

Author
------

-   Frontend Mentor - [@mano-coder](https://www.frontendmentor.io/profile/mano-coder)

Acknowledgments
---------------

Thanks to my AI thought partner, Gemini, for helping me walk through the logic of the "borrowing" method for day calculations and responsive CSS breakpoints.

```

Would you like me to help you write the **Solution Description** for your Frontend

```

```
