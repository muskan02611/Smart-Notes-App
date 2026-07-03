let notes = JSON.parse(localStorage.getItem("notes")) || [];

const themeBtn = document.getElementById("themeBtn");

function saveNotes(){
  localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes(noteList = notes){
  const notesContainer = document.getElementById("notesContainer");
  notesContainer.innerHTML = "";

  noteList.sort((a, b) => b.pinned - a.pinned);

  noteList.forEach((note, index) => {
    const noteCard = document.createElement("div");
    noteCard.className = note.pinned ? "note pinned" : "note";

    noteCard.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.text}</p>
      <div class="note-actions">
        <button class="pin-btn" onclick="togglePin(${index})">
          ${note.pinned ? "Unpin" : "Pin"}
        </button>
        <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
      </div>
    `;

    notesContainer.appendChild(noteCard);
  });
}

function addNote(){
  const title = document.getElementById("noteTitle").value.trim();
  const text = document.getElementById("noteText").value.trim();

  if(title === "" || text === ""){
    alert("Please enter title and note");
    return;
  }

  notes.push({
    title,
    text,
    pinned: false
  });

  saveNotes();

  document.getElementById("noteTitle").value = "";
  document.getElementById("noteText").value = "";

  displayNotes();
}

function deleteNote(index){
  notes.splice(index, 1);
  saveNotes();
  displayNotes();
}

function togglePin(index){
  notes[index].pinned = !notes[index].pinned;
  saveNotes();
  displayNotes();
}

function searchNotes(){
  const searchValue = document.getElementById("searchInput").value.toLowerCase();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchValue) ||
    note.text.toLowerCase().includes(searchValue)
  );

  displayNotes(filteredNotes);
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.innerText = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

displayNotes();