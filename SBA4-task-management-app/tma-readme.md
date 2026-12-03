###Overview
In this assessment, you will build a Task Management App that allows users to add tasks with deadlines, assign categories, and update the status of each task. This app will require you to apply a wide range of JavaScript concepts, including arrays, objects, DOM manipulation, conditionals, and local storage to persist the task data.

###Objective
You will create a dynamic task management app that lets users:

Add new tasks with details such as the task name, category, deadline, and status.
Update the status of tasks to reflect their progress (e.g., “In Progress,” “Completed,” “Overdue”).
Automatically update task status based on the current date (tasks past their deadline will be marked as “Overdue”).
Filter tasks by status or category.
Persist task data using local storage so tasks are saved even after refreshing the page.

###Project Requirements
1. Adding New Tasks
Create input fields for the task name, category, deadline, and an initial status (e.g., “In Progress”).
Include an “Add Task” button that will add the task to the task list.
Each task should be stored as an object with properties such as task name, category, deadline, and status.
Add the task object to an array that holds all tasks.
2. Displaying the Task List
Create an HTML structure (such as an unordered list or table) to display the task list.
For each task, display the task name, category, deadline, and status.
Dynamically update the task list in the browser each time a new task is added or a status is updated.
3. Updating Task Status
Allow users to update the status of tasks (e.g., “In Progress,” “Completed”) via a dropdown or button.
Automatically check each task’s deadline and mark tasks as “Overdue” if the current date has passed the deadline.
Update the displayed task list whenever a task’s status changes.
4. Filtering Tasks
Add functionality to filter tasks by category or status (e.g., show only “Completed” tasks or tasks under the “Work” category).
Provide a dropdown or set of buttons for users to choose a filter.
When a filter is selected, only display the tasks that match the selected category or status.
5. Persisting Task Data with Local Storage
Use local storage to save the current state of the task list so that tasks are restored when the page is refreshed.
Ensure that task data (including name, category, deadline, and status) is stored and retrieved correctly.

Reflection: Write a short reflection (100-200 words) included within the repository discussing:

Challenges faced during the project.
How you approached solving those challenges.
What you would improve if given more time.


==========================================================================
During this project, I faced several challenges, especially with DOM manipulation, date comparison, and filtering. I initially struggled with dynamically creating table rows and cells and displaying the correct input values. I also had difficulty understanding how to store tasks in an array of objects and display only the tasks that matched the selected filters. Another challenge was understanding where to place functions and event listeners.

I approached these challenges by breaking down the requirements into smaller tasks, using console.log() to debug, reviewing my notes, and testing each functionality separately. I also used AI assistance when I got stuck, especially with filtering and organizing my code into reusable functions.

If given more time, I would improve my application by:
- Making the task list persistent using localStorage.
- Improving the styling and user experience.
- Making my code more efficient and reusable.

This project helped me identify the JavaScript concepts I need to practice more, especially arrays, functions, and DOM manipulation.