const overlay = document.querySelector(".overlay");
const addBtn = document.querySelector(".add-task");
const saveBtn = document.querySelector(".save");
const cancelBtn = document.querySelector(".cancel");
const modalTitle = document.querySelector(".modal-title");
const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDescription");
const columns = document.querySelectorAll(".column");

let tasks = JSON.parse(localStorage.getItem("kanban-tasks")) || [];
let editMode = false;
let editTaskId = null;

/* =============================
   Modal Controls
============================= */

addBtn.addEventListener("click", () => {
  openModal("create");
});

cancelBtn.addEventListener("click", closeModal);

overlay.addEventListener("click", e => {
  if (e.target === overlay) closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

function openModal(mode, task = null){
  overlay.classList.remove("hidden");

  if(mode === "edit"){
    editMode = true;
    editTaskId = task.id;
    modalTitle.textContent = "Edit Task";
    titleInput.value = task.title;
    descInput.value = task.description;
  } else {
    editMode = false;
    editTaskId = null;
    modalTitle.textContent = "Create Task";
    titleInput.value = "";
    descInput.value = "";
  }

  titleInput.focus();
}

function closeModal(){
  overlay.classList.add("hidden");
}

/* =============================
   Save Task
============================= */

saveBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  if(!title) return;

  if(editMode){
    tasks = tasks.map(t => {
      if(t.id === editTaskId){
        t.title = title;
        t.description = descInput.value;
      }
      return t;
    });
  } else {
    const newTask = {
      id: Date.now(),
      title,
      description: descInput.value,
      status: "todo"
    };
    tasks.push(newTask);
  }

  persist();
  render();
  closeModal();
});

/* =============================
   Render
============================= */

function render(){
  columns.forEach(col=>{
    col.querySelector(".cards").innerHTML = "";
  });

  tasks.forEach(task=>{
    const card = document.createElement("div");
    card.className = "card";
    card.draggable = true;
    card.dataset.id = task.id;

    card.innerHTML = `
      <div>
        <h3>${task.title}</h3>
        <p>${task.description}</p>
      </div>
      <div class="card-buttons">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    const column = document.querySelector(`[data-status="${task.status}"] .cards`);
    column.appendChild(card);
  });

  updateCounts();
  attachEvents();
}

function updateCounts(){
  columns.forEach(col=>{
    const count = col.querySelectorAll(".card").length;
    col.querySelector(".count").textContent = count;
  });
}

/* =============================
   Drag & Drop
============================= */

function attachEvents(){
  const cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    card.addEventListener("dragstart", ()=>{
      card.classList.add("dragging");
    });

    card.addEventListener("dragend", ()=>{
      card.classList.remove("dragging");
    });

    card.querySelector(".delete").addEventListener("click", ()=>{
      tasks = tasks.filter(t=>t.id != card.dataset.id);
      persist();
      render();
    });

    card.querySelector(".edit").addEventListener("click", ()=>{
      const task = tasks.find(t=>t.id == card.dataset.id);
      openModal("edit", task);
    });
  });
}

columns.forEach(col=>{
  col.addEventListener("dragover", e=>{
    e.preventDefault();
    col.classList.add("drag-over");
  });

  col.addEventListener("dragleave", ()=>{
    col.classList.remove("drag-over");
  });

  col.addEventListener("drop", ()=>{
    const card = document.querySelector(".dragging");
    const id = Number(card.dataset.id);
    const newStatus = col.dataset.status;

    tasks = tasks.map(t=>{
      if(t.id === id) t.status = newStatus;
      return t;
    });

    persist();
    render();
  });
});

/* =============================
   Storage
============================= */

function persist(){
  localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
}

/* Initialize */
render();