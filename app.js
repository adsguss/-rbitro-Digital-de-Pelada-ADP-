
let seconds = 600;
let interval = null;

function updateTimer() {
  let m = Math.floor(seconds/60);
  let s = seconds%60;
  document.getElementById('timerDisplay').innerText =
    m + ':' + String(s).padStart(2,'0');
}

function start() {
  if(interval) return;
  interval = setInterval(() => {
    if(seconds>0) seconds--;
    updateTimer();
  },1000);
}

function pause() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  pause();
  seconds = 600;
  updateTimer();
}

function showTab(id) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function sortTeams() {
  const names = document.getElementById('players').value
    .split('\n').filter(n => n.trim() !== '');
  const teamCount = parseInt(document.getElementById('teamCount').value);

  names.sort(() => Math.random() - 0.5);

  const teams = Array.from({length: teamCount}, () => []);
  names.forEach((name, i) => {
    teams[i % teamCount].push(name);
  });

  const container = document.getElementById('teams');
  container.innerHTML = '';

  teams.forEach((team, i) => {
    const div = document.createElement('div');
    div.className = 'team';
    div.innerHTML = `<h3>Time ${i+1}</h3><ul>${team.map(p => `<li>${p}</li>`).join('')}</ul>`;
    container.appendChild(div);
  });
}

function clearNames() {
  document.getElementById('players').value = '';
  document.getElementById('teams').innerHTML = '';
}

updateTimer();

function shuffleTeams() {
  const input = document.getElementById("playersInput").value.trim();
  const teamCount = parseInt(document.getElementById("teamsCount").value);
  const playersPerTeam = parseInt(document.getElementById("playersPerTeam").value);
  const errorMessage = document.getElementById("errorMessage");
  const resultDiv = document.getElementById("teamsResult");

  errorMessage.textContent = "";
  resultDiv.innerHTML = "";

  if (!input) {
    errorMessage.textContent = "Insira os nomes dos jogadores.";
    return;
  }

  let players = input.split("\n").map(p => p.trim()).filter(p => p !== "");
  const totalNeeded = teamCount * playersPerTeam;

  if (players.length < totalNeeded) {
    errorMessage.textContent =
      `Jogadores insuficientes. Necessário: ${totalNeeded}, informados: ${players.length}`;
    return;
  }

  // Embaralhar jogadores
  players.sort(() => Math.random() - 0.5);

  // Criar times
  let teams = Array.from({ length: teamCount }, () => []);

  for (let i = 0; i < totalNeeded; i++) {
    teams[i % teamCount].push(players[i]);
  }

  // Renderizar times
  teams.forEach((team, index) => {
    const teamDiv = document.createElement("div");
    teamDiv.classList.add("team");

    teamDiv.innerHTML = `
      <h3>Time ${String.fromCharCode(65 + index)}</h3>
      <ul>
        ${team.map(player => `<li>${player}</li>`).join("")}
      </ul>
    `;

    resultDiv.appendChild(teamDiv);
  });
}

function clearNames() {
  document.getElementById("playersInput").value = "";
  document.getElementById("teamsResult").innerHTML = "";
  document.getElementById("errorMessage").textContent = "";
}
