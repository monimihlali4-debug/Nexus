/* NEXUS V10 — local interface functions. No external AI is claimed here. */
"use strict";
const byId = (id) => document.getElementById(id);
const storage = {
  read(key, fallback) { try { const value = localStorage.getItem(key); return value === null ? fallback : value; } catch (_) { return fallback; } },
  write(key, value) { try { localStorage.setItem(key, value); return true; } catch (_) { return false; } }
};
const minds = [
  {name:"INVENTOR",role:"CREATION · ENGINEERING · DESIGN",prompt:"Develop possible designs, mechanisms and practical solutions. Identify what would need to be built."},
  {name:"SCIENTIST",role:"RESEARCH · EVIDENCE · TESTING",prompt:"Identify what is known, what must be verified, testable assumptions and evidence gaps."},
  {name:"STRATEGIST",role:"PLANNING · FEASIBILITY · EXECUTION",prompt:"Assess feasibility, resources, sequence, risks, constraints and measurable next steps."},
  {name:"SYNTHESIZER",role:"CRITIQUE · SYNTHESIS · IMPROVEMENT",prompt:"Challenge weak assumptions, compare the other perspectives and propose the strongest integrated direction."}
];
let lastResponse = "";
function makeReviewCard(mind, command) {
  const card = document.createElement("article");
  card.className = "review-card";
  const heading = document.createElement("h3");
  heading.textContent = mind.name;
  const body = document.createElement("p");
  body.textContent = "Review brief prepared for: “" + command + "” " + mind.prompt;
  const role = document.createElement("div");
  role.className = "review-role";
  role.textContent = mind.role;
  card.append(heading, body, role);
  return card;
}
function prepareReview() {
  const command = byId("commandInput").value.trim();
  const status = byId("commandStatus");
  const grid = byId("reviewGrid");
  if (!command) { status.textContent = "Enter a command first."; byId("commandInput").focus(); return; }
  grid.replaceChildren(...minds.map((mind) => makeReviewCard(mind, command)));
  lastResponse = "Sir, your command has been captured. Four specialist review briefs have been prepared locally. Live AI analysis is not connected yet.";
  status.textContent = "FOUR REVIEW BRIEFS PREPARED · LOCAL MODE · NO AI MODEL CONNECTED";
  byId("systemState").textContent = "LOCAL REVIEW READY";
  byId("engineBadge").textContent = "BACKEND NOT CONNECTED";
  storage.write("nexus_v10_last_command", command);
  const history = JSON.parse(storage.read("nexus_v10_history", "[]"));
  history.unshift({command, time:new Date().toISOString()});
  storage.write("nexus_v10_history", JSON.stringify(history.slice(0,20)));
}
function renderTasks() {
  const list = byId("taskList");
  let tasks;
  try { tasks = JSON.parse(storage.read("nexus_v10_tasks", "[]")); } catch (_) { tasks = []; }
  list.replaceChildren();
  if (!tasks.length) {
    const empty = document.createElement("li"); empty.className = "empty-task"; empty.textContent = "No tasks yet."; list.append(empty); return;
  }
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    const label = document.createElement("span"); label.textContent = task;
    const remove = document.createElement("button"); remove.className = "secondary"; remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      const current = JSON.parse(storage.read("nexus_v10_tasks", "[]"));
      current.splice(index, 1); storage.write("nexus_v10_tasks", JSON.stringify(current)); renderTasks();
    });
    item.append(label, remove); list.append(item);
  });
}
function addTask() {
  const field = byId("taskInput"); const value = field.value.trim();
  if (!value) return;
  const tasks = JSON.parse(storage.read("nexus_v10_tasks", "[]"));
  tasks.push(value); storage.write("nexus_v10_tasks", JSON.stringify(tasks));
  field.value = ""; renderTasks();
}
function saveNotes() {
  const ok = storage.write("nexus_v10_notes", byId("notes").value);
  byId("notesStatus").textContent = ok ? "Notes saved on this device in this browser." : "This browser blocked local storage; notes were not saved.";
}
function startVoiceInput() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const status = byId("commandStatus");
  if (!Recognition) { status.textContent = "Voice recognition is not supported in this browser. You can type your command."; return; }
  const recognition = new Recognition();
  recognition.lang = "en-ZA"; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onstart = () => { status.textContent = "LISTENING — speak your command."; };
  recognition.onresult = (event) => { byId("commandInput").value = event.results[0][0].transcript; status.textContent = "VOICE COMMAND CAPTURED — review it before submitting."; };
  recognition.onerror = () => { status.textContent = "Voice input failed or permission was denied."; };
  recognition.onend = () => { if (status.textContent.startsWith("LISTENING")) status.textContent = "Voice input ended."; };
  recognition.start();
}
function speakResponse() {
  if (!lastResponse) { byId("commandStatus").textContent = "There is no response to read aloud yet."; return; }
  if (!("speechSynthesis" in window)) { byId("commandStatus").textContent = "Speech output is not supported in this browser."; return; }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(lastResponse));
}
byId("runCommand").addEventListener("click", prepareReview);
byId("voiceCommand").addEventListener("click", startVoiceInput);
byId("speakResponse").addEventListener("click", speakResponse);
byId("saveNotes").addEventListener("click", saveNotes);
byId("addTask").addEventListener("click", addTask);
byId("taskInput").addEventListener("keydown", (event) => { if (event.key === "Enter") addTask(); });
byId("notes").value = storage.read("nexus_v10_notes", "");
renderTasks();
