const corridas = [
  {
    nome: "II Volta do Hospital Municipal de Passo Fundo",
    data: "11/10/2025",
    local: "Rua Alcides Moura, em frente ao Hospital Municipal",
    vagas: 200,
    horario: "8h30",
    descricao: "Corrida solidária em prol do Hospital Municipal. Traga um brinquedo novo ou em bom estado para confirmar sua inscrição!"
  },
  {
    nome: "Maratona São João",
    data: "01/12/2025",
    local: "Avenida Brasil",
    vagas: 300,
    horario: "7h00",
    descricao: "Prova tradicional de fim de ano, reunindo atletas de toda a região."
  },
  {
    nome: "Desafio 10K PF",
    data: "20/01/2026",
    local: "Campus da UPF",
    vagas: 150,
    horario: "7h30",
    descricao: "Prova desafiadora no coração do campus, voltada para corredores intermediários e avançados."
  }
];

// Inserir corridas na página
const lista = document.getElementById("lista-corridas");
const select = document.getElementById("corrida");

corridas.forEach(c => {
  const div = document.createElement("div");
  div.className = "card-corrida";
  div.innerHTML = `
    <h3 class="text-xl font-bold text-orange-600 mb-1">${c.nome}</h3>
    <p class="text-gray-600 mb-2">${c.descricao}</p>
    <ul class="text-sm text-gray-700 space-y-1">
      <li>📅 <strong>Data:</strong> ${c.data}</li>
      <li>📍 <strong>Local:</strong> ${c.local}</li>
      <li>🕗 <strong>Horário:</strong> ${c.horario}</li>
      <li>🎟️ <strong>Vagas:</strong> ${c.vagas}</li>
    </ul>
  `;
  lista.appendChild(div);

  const opt = document.createElement("option");
  opt.value = c.nome;
  opt.textContent = `${c.nome} – ${c.data}`;
  select.appendChild(opt);
});

// Formulário de inscrição
document.getElementById("form-inscricao").addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const corridaSelecionada = select.value;

  if (!nome || !email || !corridaSelecionada) {
    alert("⚠️ Preencha todos os campos antes de confirmar.");
    return;
  }

  const msg = document.getElementById("mensagem");
  msg.classList.remove("hidden");
  msg.textContent = `✅ Inscrição confirmada para "${corridaSelecionada}"!`;

  e.target.reset();
  setTimeout(() => msg.classList.add("hidden"), 5000);
});
