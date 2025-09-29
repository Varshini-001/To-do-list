function addTask(type) {
  const taskInput = document.getElementById(`${type}-task`);
  const dateInput = document.getElementById(`${type}-date`);
  const timeInput = document.getElementById(`${type}-time`);
  const ampmInput = document.getElementById(`${type}-ampm`);
  const priority = document.getElementById(`${type}-priority`);
  const list = document.getElementById(`${type}-list`);

  if (!taskInput.value.trim() || !timeInput.value.trim() || !dateInput.value) {
    alert("Please enter task, date, and time (HH:MM or HH.MM)");
    return;
  }

  // Format date
  const [year, month, day] = dateInput.value.split("-");
  const formattedDate = `${day}/${month}/${year}`;

  // Normalize time
  let timeStr = timeInput.value.replace('.', ':');
  const formattedTime = `${timeStr} ${ampmInput.value}`;

  let priorityClass = "";
  if (priority.value === "High") priorityClass = "priority-high";
  else if (priority.value === "Normal") priorityClass = "priority-normal";
  else if (priority.value === "Low") priorityClass = "priority-low";

  const li = document.createElement("li");
  li.innerHTML = `
    ${taskInput.value}   -   ${formattedDate}   ${formattedTime}   
    <span class="${priorityClass}">[${priority.value}]</span>
    <span class="delete-btn" onclick="this.parentElement.remove()">X</span>
  `;

  list.appendChild(li);

  // Clear inputs
  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
  ampmInput.value = "AM";
  priority.value = "Normal";
}
