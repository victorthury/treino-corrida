const form = document.getElementById("blocoForm");
const tabela = document.getElementById("tabelaTreino").querySelector("tbody");
const tipoBloco = document.getElementById("tipoBloco");
const fimTreinoCell = document.getElementById("fimTreino");
const unidadeTreino = document.getElementById("unidadeTreino");

let tempoAtual = 0;

function formatValor(valor) {
  if (unidadeTreino.value === "m") {
    return valor.toFixed(0) + " m";
  } else {
    return valor + " min";
  }
}

// Atualiza labels de duração conforme unidade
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

// Alterna entre campos de bloco simples e alternado
tipoBloco.addEventListener("change", () => {
  document.querySelectorAll(".bloco-simples").forEach((el) => {
    el.classList.toggle("d-none", tipoBloco.value !== "simples");
  });
  document.querySelectorAll(".bloco-alternado").forEach((el) => {
    el.classList.toggle("d-none", tipoBloco.value !== "alternado");
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nomeBloco").value;
  const repeticoes = parseInt(document.getElementById("repeticoesBloco").value);

  if (tipoBloco.value === "simples") {
    const desc = document.getElementById("descricaoBloco").value;
    const duracao = parseFloat(document.getElementById("duracaoBloco").value);

    for (let i = 1; i <= repeticoes; i++) {
      const inicio = tempoAtual;
      const fim = tempoAtual + duracao;

      const row = tabela.insertRow();
      row.innerHTML = `
        <td>${nome} ${repeticoes > 1 ? "(" + i + ")" : ""}</td>
        <td>${desc}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
        <td>${formatValor(fim)}</td>
      `;

      tempoAtual = fim;
    }
  } else if (tipoBloco.value === "alternado") {
    const atividade1 = document.getElementById("atividade1").value;
    const duracao1 = parseFloat(document.getElementById("duracao1").value);
    const atividade2 = document.getElementById("atividade2").value;
    const duracao2 = parseFloat(document.getElementById("duracao2").value);

    for (let i = 1; i <= repeticoes; i++) {
      // Atividade 1
      let inicio = tempoAtual;
      let fim = tempoAtual + duracao1;
      let row1 = tabela.insertRow();
      row1.innerHTML = `
        <td>${nome} (${i})</td>
        <td>${atividade1}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
        <td>${formatValor(fim)}</td>
      `;
      tempoAtual = fim;

      // Atividade 2
      inicio = tempoAtual;
      fim = tempoAtual + duracao2;
      let row2 = tabela.insertRow();
      row2.innerHTML = `
        <td>${nome} (${i})</td>
        <td>${atividade2}</td>
        <td><strong>${formatValor(inicio)}</strong></td>
        <td>${formatValor(fim)}</td>
      `;
      tempoAtual = fim;
    }
  }

  fimTreinoCell.textContent = formatValor(tempoAtual);

  form.reset();
  tipoBloco.dispatchEvent(new Event("change")); // reseta visibilidade
});
