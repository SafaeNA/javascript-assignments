
Reflection Questions

1. How did event.preventDefault() help in handling form submission?

I used event.preventDefault() to stop the page from refreshing when submitting the form so I could validate the inputs first.
===================================
2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

 HTML5 validation checks basic rules, like required fields and minimum length. JavaScript allows me to add custom checks and error messages. Using both makes validation easier.

===================================
3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

 I used localStorage.setItem() to save the username and localStorage.getItem() to retrieve it when the page reloads. It is not safe to store sensitive information like passwords because other scripts can access it.
===================================
4. Describe a challenge you faced in implementing the real-time validation and how you solved it

 One challenge was checking if both passwords matched. I solved it by checking the confirm password field again whenever the original password changed.
===================================
5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

 I used simple and clear error messages to help users understand what they needed to fix. I displayed the messages when the input was invalid and cleared them when it became valid.