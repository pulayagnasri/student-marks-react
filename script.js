// sample dataset
const students = [
  { id: "S1", name: "Anu", subject: "Math", score: 92, year: 2025 },
  { id: "S2", name: "Bala", subject: "Physics", score: 78, year: 2025 },
  { id: "S3", name: "Chinni", subject: "Chemistry", score: 85, year: 2024 },
  { id: "S4", name: "Deepa", subject: "Math", score: 67, year: 2025 },
  { id: "S5", name: "Esha", subject: "Physics", score: 90, year: 2024 },
  { id: "S6", name: "Faisal", subject: "Chemistry", score: 73, year: 2025 },
  { id: "S7", name: "Gopi", subject: "Math", score: 88, year: 2024 },
  { id: "S8", name: "Hema", subject: "Physics", score: 55, year: 2025 },
];

// app state
let state = {
  data: [...students],
  sortKey: null,
  sortDir: null, // 'asc' | 'desc'
  filters: {
    subject: "all",
    minScore: null,
    maxScore: null
  }
};

const tbody = document.querySelector("#marksTable tbody");
const subjectFilter = document.getElementById("subjectFilter");
const minScoreInput = document.getElementById("minScore");
const maxScoreInput = document.getElementById("maxScore");
const resetBtn = document.getElementById("resetBtn");
const headers = document.querySelectorAll("#marksTable thead th");

// populate subject dropdown from data
function populateSubjectOptions(){
  const subjects = Array.from(new Set(students.map(s=>s.subject)));
  subjects.sort();
  subjects.forEach(sub=>{
    const opt = document.createElement("option");
    opt.value = sub;
    opt.textContent = sub;
    subjectFilter.appendChild(opt);
  });
}

// render rows based on filtered & sorted data
function renderTable(){
  let rows = students.slice();

  // filters
  const f = state.filters;
  if(f.subject && f.subject !== "all"){
    rows = rows.filter(r => r.subject === f.subject);
  }
  if(f.minScore !== null && f.minScore !== ""){
    const min = Number(f.minScore);
    rows = rows.filter(r => r.score >= min);
  }
  if(f.maxScore !== null && f.maxScore !== ""){
    const max = Number(f.maxScore);
    rows = rows.filter(r => r.score <= max);
  }

  // sort
  if(state.sortKey){
    const key = state.sortKey;
    const dir = state.sortDir === "asc" ? 1 : -1;
    rows.sort((a,b)=>{
      const va = a[key];
      const vb = b[key];
      // numeric vs string
      if(typeof va === "number" && typeof vb === "number"){
        return (va - vb) * dir;
      }
      // fallback string compare
      return va.toString().localeCompare(vb.toString(), undefined, { numeric: true }) * dir;
    });
  }

  // render
  tbody.innerHTML = "";
  if(rows.length === 0){
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No records match filters.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  rows.forEach(r=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.subject}</td>
      <td>${r.score}</td>
      <td>${r.year}</td>
    `;
    tbody.appendChild(tr);
  });

  updateSortIndicators();
}

// header click handlers for sorting
function attachHeaderSort(){
  headers.forEach(h=>{
    h.addEventListener("click", ()=>{
      const key = h.getAttribute("data-key");
      if(!key) return;
      if(state.sortKey === key){
        // toggle direction
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = "asc";
      }
      renderTable();
    });
  });
}

function updateSortIndicators(){
  headers.forEach(h=>{
    const key = h.getAttribute("data-key");
    const span = h.querySelector(".sort-indicator");
    if(state.sortKey === key){
      span.textContent = state.sortDir === "asc" ? "▲" : "▼";
    } else {
      span.textContent = "";
    }
  });
}

// inputs event binding
function attachFilters(){
  subjectFilter.addEventListener("change", (e)=>{
    state.filters.subject = e.target.value;
    renderTable();
  });

  minScoreInput.addEventListener("input", (e)=>{
    state.filters.minScore = e.target.value;
    renderTable();
  });

  maxScoreInput.addEventListener("input", (e)=>{
    state.filters.maxScore = e.target.value;
    renderTable();
  });

  resetBtn.addEventListener("click", ()=>{
    subjectFilter.value = "all";
    minScoreInput.value = "";
    maxScoreInput.value = "";
    state.filters = { subject: "all", minScore: null, maxScore: null };
    state.sortKey = null;
    state.sortDir = null;
    renderTable();
  });
}

// init
(function init(){
  populateSubjectOptions();
  attachHeaderSort();
  attachFilters();
  renderTable();
})();
