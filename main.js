const form = document.getElementById("blocoForm");
const tabela = document.getElementById("tabelaTreino").querySelector("tbody");
const tipoBloco = document.getElementById("tipoBloco");
const fimTreinoCell = document.getElementById("fimTreino");
const unidadeTreino = document.getElementById("unidadeTreino");
const limparBtn = document.getElementById("limparTreino");

// Seletores do bloco simples
const velocidadeSelect = document.getElementById("velocidadeBloco");
const inclinacaoSelect = document.getElementById("inclinacaoBloco");

// Seletores do bloco alternado
const velocidade1 = document.getElementById("velocidade1");
const inclinacao1 = document.getElementById("inclinacao1");
const velocidade2 = document.getElementById("velocidade2");
const inclinacao2 = document.getElementById("inclinacao2");

// Função genérica para preencher selects de velocidade/inclinação
function popularSelect(select, inicio, fim, passo, sufixo = "") {
  for (let v = inicio; v <= fim + 0.0001; v += passo) {
    const option = document.createElement("option");
    option.value = v.toFixed(1);
    option.textContent = v.toFixed(1) + sufixo;
    select.appendChild(option);
  }
}

// Popular todos os selects com as opções corretas
popularSelect(velocidadeSelect, 4, 16, 0.5, " km/h");
popularSelect(inclinacaoSelect, 0, 15, 0.5, "%");
popularSelect(velocidade1, 4, 16, 0.5, " km/h");
popularSelect(inclinacao1, 0, 15, 0.5, "%");
popularSelect(velocidade2, 4, 16, 0.5, " km/h");
popularSelect(inclinacao2, 0, 15, 0.5, "%");

let tempoAtual = 0;

// Formata o valor de tempo/distância conforme unidade global
function formatValor(valor) {
  if (unidadeTreino.value === "m") {
    return valor.toFixed(0) + " m";
  } else {
    return valor + " min";
  }
}

// Atualiza labels de duração quando troca unidade
unidadeTreino.addEventListener("change", () => {
  const unidade = unidadeTreino.value === "m" ? "m" : "min";
  document.getElementById("labelDuracao").textContent = `Duração (${unidade})`;
  document.getElementById(
    "labelDuracao1"
  ).textContent = `Duração 1 (${unidade})`;
  document.getElementById(
    "labelDuracao2"
  ).textContent = `Duração 2 (${unidade})`;
  tempoAtual = 0;
  tabela.innerHTML = "";
  fimTreinoCell.textContent = "0";
});

// Alterna entre campos simples e alternados
tipoBloco.addEventListener("change", () => {
  document.querySelectorAll(".bloco-simples").forEach((el) => {
    el.classList.toggle("d-none", tipoBloco.value !== "simples");
  });
  document.querySelectorAll(".bloco-alternado").forEach((el) => {
    el.classList.toggle("d-none", tipoBloco.value !== "alternado");
  });
});

// Submissão do formulário
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nomeBloco").value.trim();
  const repeticoes = parseInt(document.getElementById("repeticoesBloco").value);

  if (!nome) {
    alert("Informe um nome para o bloco.");
    return;
  }

  if (tipoBloco.value === "simples") {
    const duracao = parseFloat(document.getElementById("duracaoBloco").value);
    const velocidade = parseFloat(velocidadeSelect.value);
    const inclinacao = parseFloat(inclinacaoSelect.value);

    if (isNaN(duracao) || duracao <= 0) {
      alert("Informe uma duração válida para o bloco.");
      return;
    }

    for (let i = 1; i <= repeticoes; i++) {
      const inicio = tempoAtual;
      const desc = `vel: ${velocidade.toFixed(
        1
      )} km/h incl: ${inclinacao.toFixed(1)}`;

      const row = tabela.insertRow();
      row.innerHTML = `
        <td>${nome} ${repeticoes > 1 ? "(" + i + ")" : ""}</td>
        <td>${desc}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
      `;

      tempoAtual += duracao;
      row.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  } else if (tipoBloco.value === "alternado") {
    const atividade1 =
      document.getElementById("atividade1").value.trim() || "Atividade 1";
    const duracao1 = parseFloat(document.getElementById("duracao1").value);
    const atividade2 =
      document.getElementById("atividade2").value.trim() || "Atividade 2";
    const duracao2 = parseFloat(document.getElementById("duracao2").value);
    const vel1 = parseFloat(velocidade1.value);
    const inc1 = parseFloat(inclinacao1.value);
    const vel2 = parseFloat(velocidade2.value);
    const inc2 = parseFloat(inclinacao2.value);

    if (isNaN(duracao1) || isNaN(duracao2) || duracao1 <= 0 || duracao2 <= 0) {
      alert("Informe durações válidas para as atividades alternadas.");
      return;
    }

    for (let i = 1; i <= repeticoes; i++) {
      // Atividade 1
      let inicio = tempoAtual;
      const desc1 = `${atividade1} — vel: ${vel1.toFixed(
        1
      )} km/h incl: ${inc1.toFixed(1)}`;
      let row1 = tabela.insertRow();
      row1.innerHTML = `
        <td>${nome} (${i})</td>
        <td>${desc1}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
      `;
      tempoAtual += duracao1;

      // Atividade 2
      inicio = tempoAtual;
      const desc2 = `${atividade2} — vel: ${vel2.toFixed(
        1
      )} km/h incl: ${inc2.toFixed(1)}`;
      let row2 = tabela.insertRow();
      row2.innerHTML = `
        <td>${nome} (${i})</td>
        <td>${desc2}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
      `;
      tempoAtual += duracao2;

      row2.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }

  fimTreinoCell.textContent = formatValor(tempoAtual);
  form.reset();
  tipoBloco.dispatchEvent(new Event("change")); // Reseta visibilidade
});

// Botão "Limpar treino"
limparBtn.addEventListener("click", () => {
  tabela.innerHTML = "";
  tempoAtual = 0;
  fimTreinoCell.textContent = "0";
});
