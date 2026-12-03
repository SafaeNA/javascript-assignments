let taskName = document.getElementById("taskName");
let taskCategory = document.getElementById("taskCategory");
let taskDeadline = document.getElementById("taskDeadline");
let taskStatus = document.getElementById("taskStatus");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");
let filterCategory = document.getElementById("filterCategory");
let filterStatus = document.getElementById("filterStatus");
const currentDate = new Date().toLocaleDateString("en-CA"); // Get current date in YYYY-MM-DD format

// Array to store all tasks
let tasks = [];

addTaskBtn.addEventListener("click", function () {
  //=======================Task Name===================
  //get task value
  let taskNameValue = taskName.value;

  // Create a new DOM element
  const newTaskRow = document.createElement("tr");
  const newTaskName = document.createElement("td");

  // Add input text in the newly created td
  newTaskName.textContent = taskNameValue;

  // Append the cell to the row
  newTaskRow.appendChild(newTaskName);

  // Add the new task to the tasks array
  tasks.push({
    name: taskNameValue,
    category: taskCategory.value,
    deadline: taskDeadline.value,
    status: taskDeadline.value < currentDate ? "Overdue" : taskStatus.value,
  });

  // Clear the input field
  taskName.value = "";
  //=======================Task Category===================
  const taskGategoryValue = taskCategory.value;
  const newTaskGategory = document.createElement("td");

  newTaskGategory.textContent = taskGategoryValue;
  newTaskRow.appendChild(newTaskGategory);

  //=======================Task Deadline===================
  const taskDeadlineValue = taskDeadline.value;
  const newTaskDeadline = document.createElement("td");

  newTaskDeadline.textContent = taskDeadlineValue;
  newTaskRow.appendChild(newTaskDeadline);

  //=======================Task Status===================
  const taskStatusValue = taskStatus.value;
  const newTaskStatus = document.createElement("td");

  //if task deadline < current date ==> task status is overdue

  if (taskDeadlineValue < currentDate) {
    console.log("what is the date", currentDate);
    newTaskStatus.textContent = "Overdue";
  } else {
    newTaskStatus.textContent = taskStatusValue;
  }

  newTaskRow.appendChild(newTaskStatus);

  //
  // Append the row to the table body
  taskList.appendChild(newTaskRow);
});

//=======================Filter Tasks===================

function filterTasks() {
  let selectedCategory = filterCategory.value;
  let selectedStatus = filterStatus.value;

  let filteredTasks = tasks.filter(function (task) {
    let categoryMatch =
      selectedCategory === "All" || task.category === selectedCategory;

    let statusMatch =
      selectedStatus === "All" || task.status === selectedStatus;

    return categoryMatch && statusMatch;
  });

  // Display only matching tasks
  taskList.innerHTML = ""; // Clear the current task list

  filteredTasks.forEach(function (task) {
    const newTaskRow = document.createElement("tr");

    const newTaskName = document.createElement("td");
    newTaskName.textContent = task.name;
    newTaskRow.appendChild(newTaskName);

    const newTaskCategory = document.createElement("td");
    newTaskCategory.textContent = task.category;
    newTaskRow.appendChild(newTaskCategory);

    const newTaskDeadline = document.createElement("td");
    newTaskDeadline.textContent = task.deadline;
    newTaskRow.appendChild(newTaskDeadline);

    const newTaskStatus = document.createElement("td");
    newTaskStatus.textContent = task.status;
    newTaskRow.appendChild(newTaskStatus);

    // Append the row to the table
    taskList.appendChild(newTaskRow);
  });
}

//=======================Filter By Category===================

filterCategory.addEventListener("change", function () {
  filterTasks();
});

//=======================Filter By Status===================

filterStatus.addEventListener("change", function () {
  filterTasks();
});
