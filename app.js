const API_BASE = "https://helpdesk-mini-backend-qasu.onrender.com";

async function fetchTickets() {
  const res = await fetch(API_BASE + "/tickets");
  const tickets = await res.json();
  const list = document.getElementById("ticketsList");
  list.innerHTML = "";
  tickets.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.id}. ${t.title} - ${t.status}`;
    list.appendChild(li);
  });
}

document.getElementById("ticketForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch(API_BASE + "/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description })
  });

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  fetchTickets();
});

fetchTickets();