/* ===========================
   notes.js — Task 4
   Notes App with localStorage
   =========================== */

// ── State ──────────────────────────────────
const STORAGE_KEY = "task4_notes";
let notes        = [];       // array of note objects
let activeNoteId = null;     // currently open note id
let isDirty      = false;    // unsaved changes flag
let searchQuery  = "";

// ── Helpers ────────────────────────────────

function generateId() {
  return "_" + Math.random().toString(36).slice(2, 10);
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    + " " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

// ── LocalStorage ───────────────────────────

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    notes = raw ? JSON.parse(raw) : [];
  } catch (e) {
    notes = [];
  }
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// ── Sidebar Rendering ──────────────────────

function renderSidebar() {
  const list = document.getElementById("notes-list");
  list.innerHTML = "";

  // Filter by search
  const filtered = notes.filter(n => {
    const q = searchQuery.toLowerCase();
    return n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
  });

  // Sort: newest first
  const sorted = filtered.slice().sort((a, b) => b.updatedAt - a.updatedAt);

  if (sorted.length === 0) {
    list.innerHTML = '<li class="notes-empty">No notes found.</li>';
    return;
  }

  sorted.forEach(function (note) {
    const li = document.createElement("li");
    li.className = "note-item" + (note.id === activeNoteId ? " active" : "");
    li.onclick = function () { openNote(note.id); };

    const preview = note.body.replace(/\n/g, " ").slice(0, 55) || "No content";

    li.innerHTML = `
      <div class="note-item-title">${escapeHtml(note.title) || "Untitled Note"}</div>
      <div class="note-item-preview">${escapeHtml(preview)}…</div>
      <div class="note-item-date">${formatDate(note.updatedAt)}</div>
    `;

    list.appendChild(li);
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ── Editor ─────────────────────────────────

function showEditor() {
  document.getElementById("editor-toolbar").style.display    = "flex";
  document.getElementById("editor-area").style.display       = "flex";
  document.getElementById("editor-placeholder").style.display = "none";
}

function showPlaceholder() {
  document.getElementById("editor-toolbar").style.display    = "none";
  document.getElementById("editor-area").style.display       = "none";
  document.getElementById("editor-placeholder").style.display = "flex";
}

function openNote(id) {
  // Prompt save if dirty
  if (isDirty && activeNoteId) {
    const confirm = window.confirm("You have unsaved changes. Save before switching?");
    if (confirm) saveNote();
  }

  activeNoteId = id;
  isDirty = false;

  const note = notes.find(n => n.id === id);
  if (!note) return;

  document.getElementById("note-title-input").value = note.title;
  document.getElementById("note-body-input").value  = note.body;
  document.getElementById("toolbar-date").textContent = "Last edited: " + formatDate(note.updatedAt);

  showEditor();
  renderSidebar();
}

function createNote() {
  // Save current note first if dirty
  if (isDirty && activeNoteId) saveNote();

  const note = {
    id:        generateId(),
    title:     "",
    body:      "",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  notes.unshift(note);
  saveToStorage();
  openNote(note.id);
}

function saveNote() {
  if (!activeNoteId) return;

  const note = notes.find(n => n.id === activeNoteId);
  if (!note) return;

  note.title     = document.getElementById("note-title-input").value.trim() || "Untitled Note";
  note.body      = document.getElementById("note-body-input").value;
  note.updatedAt = Date.now();

  saveToStorage();
  isDirty = false;

  document.getElementById("toolbar-date").textContent = "Last edited: " + formatDate(note.updatedAt);
  renderSidebar();

  // Brief save confirmation on button
  const btn = document.getElementById("save-btn");
  btn.textContent = "✅ Saved";
  setTimeout(() => { btn.textContent = "💾 Save"; }, 1500);
}

function deleteNote() {
  if (!activeNoteId) return;
  if (!confirm("Delete this note? This cannot be undone.")) return;

  notes = notes.filter(n => n.id !== activeNoteId);
  saveToStorage();
  activeNoteId = null;
  isDirty = false;

  showPlaceholder();
  renderSidebar();
}

function markDirty() {
  isDirty = true;
}

function searchNotes(query) {
  searchQuery = query;
  renderSidebar();
}

// ── Keyboard Shortcuts ─────────────────────
document.addEventListener("keydown", function (e) {
  // Ctrl+S to save
  if ((e.ctrlKey || e.metaKey) && e.key === "s") {
    e.preventDefault();
    saveNote();
  }
});

// ── Init ───────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  loadFromStorage();

  // Seed with sample notes if empty
  if (notes.length === 0) {
    notes = [
      {
        id: generateId(),
        title: "Welcome to Notes App! 👋",
        body: "This is your note-taking app with localStorage.\n\nAll your notes are saved automatically in your browser — even if you close the tab.\n\nTry creating a new note, editing it, and refreshing the page to see localStorage in action!",
        createdAt: Date.now() - 100000,
        updatedAt: Date.now() - 100000,
      },
      {
        id: generateId(),
        title: "JavaScript localStorage",
        body: "localStorage.setItem('key', value)   — save data\nlocalStorage.getItem('key')          — read data\nlocalStorage.removeItem('key')       — delete a key\nlocalStorage.clear()                 — clear all\n\nData is stored as strings, so use JSON.stringify() and JSON.parse() for objects.",
        createdAt: Date.now() - 50000,
        updatedAt: Date.now() - 50000,
      },
    ];
    saveToStorage();
  }

  renderSidebar();
  showPlaceholder();
});
