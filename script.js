const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");
const themeBtn = document.getElementById("themeBtn");

let storageName = "dashboardTasks";

let tasks = JSON.parse(localStorage.getItem(storageName)) || [];

addBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", showTasks);
filterTasks.addEventListener("change", showTasks);

themeBtn.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
});

showTasks();

function addTask(){

  if(taskInput.value.trim() === "") return;

  tasks.push({
    text:taskInput.value,
    completed:false,
    due:dueDate.value,
    priority:priority.value
  });

  localStorage.setItem(storageName,JSON.stringify(tasks));

  taskInput.value="";
  dueDate.value="";

  showTasks();
}

function showTasks(){

  taskList.innerHTML="";

  let completed=0;

  let filteredTasks = tasks.filter(task=>{

    let matchesSearch = task.text
    .toLowerCase()
    .includes(searchInput.value.toLowerCase());

    let matchesFilter = true;

    if(filterTasks.value === "completed"){
      matchesFilter = task.completed;
    }

    if(filterTasks.value === "pending"){
      matchesFilter = !task.completed;
    }

    return matchesSearch && matchesFilter;

  });

  filteredTasks.forEach((task,index)=>{

    if(task.completed) completed++;

    let li = document.createElement("li");

    li.classList.add("task");

    li.innerHTML = `

<div class="task-content">

  <div class="task-left">

  <input type="checkbox"
  ${task.completed ? "checked" : ""}
  onchange="toggleTask(${index})">

  <div class="task-details">

    <div class="${task.completed ? "completed" : ""} task-text">

      ${task.text}

    </div>

    <div class="task-date">

      Due: ${task.due || "No Date"}

    </div>

    <div class="priority">

      ${task.priority || "Low"} Priority

    </div>

  </div>

</div>

</div>

<div class="task-buttons">

  <button class="edit-btn"
  onclick="editTask(${index})">

    <i class="fa-solid fa-pen"></i>

  </button>

  <button class="delete-btn"
  onclick="deleteTask(${index})">

    <i class="fa-solid fa-trash"></i>

  </button>

</div>

`;

    taskList.appendChild(li);

  });

  document.getElementById("totalTasks").innerText = tasks.length;

  document.getElementById("completedTasks").innerText =
  tasks.filter(task=>task.completed).length;

  document.getElementById("pendingTasks").innerText =
  tasks.filter(task=>!task.completed).length;

  updateProgress();
}

function toggleTask(index){

  tasks[index].completed = !tasks[index].completed;

  localStorage.setItem(storageName,JSON.stringify(tasks));

  showTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  localStorage.setItem(storageName,JSON.stringify(tasks));

  showTasks();
}

function editTask(index){

  let updated = prompt("Edit task",tasks[index].text);

  if(updated !== null){

    tasks[index].text = updated;

    localStorage.setItem(storageName,JSON.stringify(tasks));

    showTasks();
  }
}

function updateProgress(){

  let completed = tasks.filter(task=>task.completed).length;

  let total = tasks.length;

  let percent = total > 0 ?
  Math.round((completed/total)*100) : 0;

  document.getElementById("progressPercent").innerText =
  percent + "%";

  const circle = document.getElementById("progressCircle");

  const radius = 55;

  const circumference = 2 * Math.PI * radius;

  const offset = circumference - (percent/100)*circumference;

  circle.style.strokeDashoffset = offset;
}