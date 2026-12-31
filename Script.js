const candidates = [
  { name: "Priyanshu Gupta", party: "BJP", symbol: "🪷", color: "#ff922b", slogan: "Development for All" },
  { name: "Amit Sharma", party: "INC", symbol: "✋", color: "#1684ff", slogan: "Nyay aur Samanta" },
  { name: "Priya Singh", party: "TMC", symbol: "🌿", color: "#19b65c", slogan: "Sabka Saath Vikas" },
  { name: "Vikash Kumar", party: "AAP", symbol: "🧹", color: "#9c55e9", slogan: "Shiksha aur Vikas" }
];

let votes = [0, 0, 0, 0];
let registered = false;

const grid = document.getElementById("candidateGrid");

candidates.forEach((candidate, index) => {
  const card = document.createElement("div");
  card.className = "candidate";
  card.style.borderColor = candidate.color;

  card.innerHTML = `
    <div class="avatar">${candidate.symbol}</div>
    <h3>${candidate.name}</h3>
    <p style="color:${candidate.color};font-weight:bold">${candidate.party}</p>
    <p>${candidate.slogan}</p>
    <button onclick="viewCandidate(${index})">View Profile →</button>
    <button onclick="castVote(${index})" style="margin-top:8px;background:#15944a">
      Vote
    </button>
  `;

  grid.appendChild(card);
});

function scrollToCandidates() {
  document.getElementById("candidates").scrollIntoView({
    behavior: "smooth"
  });
}

function registerVoter() {
  const name = document.getElementById("voterName").value.trim();
  const id = document.getElementById("voterId").value.trim();

  if (!name || !id) {
    alert("Please enter your demo name and voter ID.");
    return;
  }

  if (registered) {
    alert("Demo voter already registered on this page.");
    return;
  }

  registered = true;
  alert("Demo registration successful! You can now cast a demo vote.");
}

function castVote(index) {
  if (!registered) {
    alert("Please complete demo registration first.");
    document.getElementById("voterName").focus();
    return;
  }

  if (localStorage.getItem("demoVoteCast")) {
    alert("A demo vote has already been recorded in this browser.");
    return;
  }

  const confirmVote = confirm(
    "Cast your demo vote for " + candidates[index].name + "?"
  );

  if (!confirmVote) return;

  votes[index]++;
  localStorage.setItem("demoVoteCast", "yes");
  localStorage.setItem("demoVotes", JSON.stringify(votes));

  alert("Demo vote recorded successfully!");
  drawResults();
}

function viewCandidate(index) {
  const c = candidates[index];

  showModal(`
    <h2>${c.symbol} ${c.name}</h2>
    <p style="color:${c.color};font-weight:bold">${c.party}</p>
    <p>${c.slogan}</p>
    <p>Sample candidate profile for an educational election demo.</p>
    <button class="primary" onclick="closeModal()">Close</button>
  `);
}

function adminLogin() {
  showModal(`
    <h2>🔐 Demo Admin Login</h2>
    <input id="adminUser" placeholder="Demo username">
    <input id="adminPass" type="password" placeholder="Demo password">
    <button class="primary" onclick="checkAdmin()">Login</button>
    <p class="note">Demo UI only. No secure admin authentication is implemented.</p>
  `);
}

function checkAdmin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  if (user === "admin" && pass === "demo123") {
    showModal(`
      <h2>Demo Admin Dashboard</h2>
      <p>Sample votes: ${votes.reduce((a, b) => a + b, 0)}</p>
      <p>This demo does not provide real election administration.</p>
      <button class="primary" onclick="closeModal()">Close</button>
    `);
  } else {
    alert("Demo login failed. Try admin / demo123");
  }
}

function showModal(content) {
  document.getElementById("modalContent").innerHTML = content;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function drawResults() {
  const canvas = document.getElementById("resultChart");
  const ctx = canvas.getContext("2d");

  const colors = ["#ff922b", "#1684ff", "#19b65c", "#9c55e9"];
  const total = votes.reduce((a, b) => a + b, 0);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let start = -Math.PI / 2;

  if (total === 0) {
    ctx.beginPath();
    ctx.arc(110, 110, 85, 0, Math.PI * 2);
    ctx.strokeStyle = "#203c67";
    ctx.lineWidth = 30;
    ctx.stroke();
  } else {
    votes.forEach((vote, i) => {
      if (vote === 0) return;

      const angle = (vote / total) * Math.PI * 2;

      ctx.beginPath();
      ctx.arc(110, 110, 85, start, start + angle);
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 30;
      ctx.stroke();

      start += angle;
    });
  }

  ctx.fillStyle = "white";
  ctx.font = "bold 18px Poppins";
  ctx.textAlign = "center";
  ctx.fillText(total, 110, 105);
  ctx.font = "12px Poppins";
  ctx.fillText("DEMO VOTES", 110, 125);

  const legend = document.getElementById("resultLegend");

  legend.innerHTML = candidates.map((c, i) => {
    const percentage = total
      ? Math.round(votes[i] / total * 100)
      : 0;

    return `
      <div class="legend-item">
        <span style="background:${colors[i]}"></span>
        ${c.party} ${percentage}%
      </div>
    `;
  }).join("");
}

const savedVotes = localStorage.getItem("demoVotes");

if (savedVotes) {
  votes = JSON.parse(savedVotes);
}

drawResults();