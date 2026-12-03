Reflection Questions: 


How did you dynamically create and append new elements to the DOM?

1. I used createElement() to create new elements and append() and appendChild() to add them to the DOM.
======
What steps did you take to ensure accurate updates to the total price?

2. I used reduce() to calculate the total price and updated it whenever a product was added, removed, or its quantity changed.
========
How did you handle invalid input for product name or price?

3. I used conditional statements to check for empty names and invalid prices, and displayed error messages when needed.
==========

What challenges did you face when implementing the remove functionality?

4. The main challenge was identifying the correct product to remove. I used unique IDs, findIndex() to locate the product, and splice() to remove it