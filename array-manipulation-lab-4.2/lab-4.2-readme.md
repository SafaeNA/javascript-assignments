1. How did array methods like push() and filter() help you manipulate data in this activity?

The push() method helped me add new items to the shopping list array without manually assigning indexes. The filter() method helped me retrieve specific items based on a condition without modifying the original array. I also learned how to use Array.from() and map() to convert DOM elements into an array containing only the shopping item names.

2. What challenges did you face when trying to filter and search for items in the array?

One of the challenges I faced was retrieving only the new added item instead of displaying the updated list. I also encountered an issue where textContent included the Remove button text. I resolved this by using firstChild.textContent.trim().

Another challenge was understanding variable scope. I tried to access a variable declared inside one event listener from another event listener, which caused a ReferenceError. These challenges helped me better understand the relationship between arrays, DOM manipulation, and event listeners.


3. How would you modify this code to make it more efficient or user-friendly?

I would improve my code by:
- Creating reusable functions to avoid code duplication.
- Preventing users from adding empty items.
- making the shopping list persisting 
- Improving the styling and layout to make the application more visually appealing, responsive, and user-friendly