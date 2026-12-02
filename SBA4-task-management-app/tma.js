let taskName = document.getElementById("taskName");
let taskCategory = document.getElementById("taskCategory");
let taskDeadline = document.getElementById("taskDeadline");
let taskStatus = document.getElementById("taskStatus");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");
const currentDate = new Date();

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

  if (taskDeadlineValue < currentDate){
    console.log("what is the date", currentDate)
    newTaskStatus.textContent = "Overdue";

  } else {
newTaskStatus.textContent = taskStatusValue;
  }

  newTaskRow.appendChild(newTaskStatus);

  //
  // Append the row to the table body
  taskList.appendChild(newTaskRow);

  // Clear input fields
//   taskName.value = "";
//   taskCategory.value = "";
});
