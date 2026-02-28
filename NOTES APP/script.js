const addNotesBtn = document.getElementById("addNotes");
const notesBox = document.getElementById("notesBox");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function save() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function formatDate(dateObj) {
  return dateObj.toLocaleString();
}

function createNoteCard(note) {
  const noteDiv = document.createElement("div");
  noteDiv.className = "notes";
  noteDiv.dataset.id = note.id;

  noteDiv.innerHTML = `
    <div>
      <h2>${note.title}</h2>
      <div>
        <i class="fa-solid fa-pen edit"></i>
        <i class="fa-solid fa-trash delete"></i>
      </div>
    </div>
    <p>${note.body}</p>
    <p class="note-date">${note.date}</p>
  `;

  notesBox.append(noteDiv);
}

function renderNotes() {
  notesBox.innerHTML = "";
  notes.forEach(createNoteCard);
}

function createPopUp(note = null) {
  if (document.querySelector(".getNote")) return;

  const popUp = document.createElement("div");
  popUp.className = "getNote";

  popUp.innerHTML = `
    <div>
      <h2>${note ? "Edit Note" : "Add Note"}</h2>
      <i class="fa-solid fa-xmark close-btn"></i>
    </div>

    <input type="text" placeholder="Title" value="${note ? note.title : ""}" />
    <textarea placeholder="Note">${note ? note.body : ""}</textarea>
    <button>${note ? "Save Changes" : "Add Note"}</button>
  `;

  document.body.append(popUp);

  const input = popUp.querySelector("input");
  const textarea = popUp.querySelector("textarea");
  const button = popUp.querySelector("button");

  popUp.querySelector(".close-btn").onclick = () => popUp.remove();

  button.onclick = () => {
    const title = input.value.trim();
    const body = textarea.value.trim();

    if (!title || !body) {
      alert("Both fields are required.");
      return;
    }

    if (note) {
      note.title = title;
      note.body = body;
      note.date = formatDate(new Date());
    } else {
      notes.push({
        id: Date.now().toString(),
        title,
        body,
        date: formatDate(new Date())
      });
    }

    save();
    renderNotes();
    popUp.remove();
  };
}

addNotesBtn.addEventListener("click", () => createPopUp());

notesBox.addEventListener("click", (e) => {
  const card = e.target.closest(".notes");
  if (!card) return;

  const id = card.dataset.id;
  const note = notes.find(n => n.id === id);

  if (e.target.classList.contains("delete")) {
    notes = notes.filter(n => n.id !== id);
    save();
    renderNotes();
  }

  if (e.target.classList.contains("edit")) {
    createPopUp(note);
  }
});

renderNotes();