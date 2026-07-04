// Get stored data or initialize
function getData() {
  return JSON.parse(localStorage.getItem("cs_entries")) || [];
}

// Save data
function saveData(data) {
  localStorage.setItem("cs_entries", JSON.stringify(data));
}

// =======================
// FORM SUBMISSION (index)
// =======================
if (document.getElementById("submissionForm")) {
  document.getElementById("submissionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const type = document.getElementById("type").value;
    const message = document.getElementById("message").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const entry = {
      type,
      message,
      name: name || "N/A",
      email: email || "N/A",
      timestamp: new Date().toLocaleString()
    };

    const data = getData();
    data.push(entry);
    saveData(data);

    document.getElementById("successMsg").textContent =
      "Your response has been submitted successfully.";

    this.reset();
  });
}

// =======================
// STAFF DASHBOARD (staff)
// =======================
let currentFilter = "all";

function loadTable(filter = "all") {
  const table = document.getElementById("dataTable");
  if (!table) return;

  table.innerHTML = "";

  const data = getData();

  const filtered = data.filter(item => {
    return filter === "all" ? true : item.type === filter;
  });

  filtered.forEach(item => {
    const row = `
      <tr>
        <td>${item.type}</td>
        <td>${item.message}</td>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.timestamp}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function filterData(type) {
  currentFilter = type;
  loadTable(type);
}

function exportCSV() {
  const data = getData();
  let csv = "Type,Message,Name,Email,Timestamp\n";

  data.forEach(item => {
    csv += `"${item.type}","${item.message}","${item.name}","${item.email}","${item.timestamp}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "complaints_suggestions.csv";
  a.click();
}

// Auto-load table if staff page
if (document.getElementById("dataTable")) {
  loadTable("all");
}