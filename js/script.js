const botaoGerarPrevia = document.querySelector("#botaoGerarPrevia");
const botaoLimpar = document.querySelector("#botaoLimpar");

const tipoEtiqueta = document.querySelector("#tipoEtiqueta");
const nomeProduto = document.querySelector("#nomeProduto");
const dataProcesso = document.querySelector("#dataProcesso");
const horaProcesso = document.querySelector("#horaProcesso");
const validadeProduto = document.querySelector("#validadeProduto");
const responsavel = document.querySelector("#responsavel");
const observacoes = document.querySelector("#observacoes");
const mensagemFormulario = document.querySelector("#mensagemFormulario");

const previewTipo = document.querySelector("#previewTipo");
const previewProduto = document.querySelector("#previewProduto");
const previewDataHora = document.querySelector("#previewDataHora");
const previewValidade = document.querySelector("#previewValidade");
const previewResponsavel = document.querySelector("#previewResponsavel");
const previewArmazenamento = document.querySelector("#previewArmazenamento");
const previewObservacoes = document.querySelector("#previewObservacoes");

function formatarData(data) {
  if (!data) {
    return "";
  }

  const partes = data.split("-");
  const ano = partes[0];
  const mes = partes[1];
  const dia = partes[2];

  return `${dia}/${mes}/${ano}`;
}

function pegarArmazenamentoSelecionado() {
  const armazenamentoSelecionado = document.querySelector('input[name="armazenamento"]:checked');

  if (!armazenamentoSelecionado) {
    return "";
  }

  return armazenamentoSelecionado.value;
}

function mostrarMensagem(texto, tipo) {
  mensagemFormulario.textContent = texto;
  mensagemFormulario.className = `form-message ${tipo}`;
}

function gerarPrevia() {
  const tipo = tipoEtiqueta.value;
  const produto = nomeProduto.value.trim();
  const data = dataProcesso.value;
  const hora = horaProcesso.value;
  const validade = validadeProduto.value;
  const nomeResponsavel = responsavel.value.trim();
  const armazenamento = pegarArmazenamentoSelecionado();
  const textoObservacoes = observacoes.value.trim();

  if (!tipo || !produto || !data || !validade || !nomeResponsavel || !armazenamento) {
    mostrarMensagem("Preencha os campos obrigatórios antes de gerar a prévia.", "form-message-error");
    return;
  }

  previewTipo.textContent = tipo.toUpperCase();
  previewProduto.textContent = produto;

  if (hora) {
    previewDataHora.textContent = `${formatarData(data)} às ${hora}`;
  } else {
    previewDataHora.textContent = formatarData(data);
  }

  previewValidade.textContent = formatarData(validade);
  previewResponsavel.textContent = nomeResponsavel;
  previewArmazenamento.textContent = armazenamento;

  if (textoObservacoes) {
    previewObservacoes.textContent = textoObservacoes;
  } else {
    previewObservacoes.textContent = "Sem observações";
  }

  mostrarMensagem("Prévia da etiqueta gerada com sucesso.", "form-message-success");
}

function limparPrevia() {
  previewTipo.textContent = "TIPO DA ETIQUETA";
  previewProduto.textContent = "Nome do produto";
  previewDataHora.textContent = "Data e horário do processo";
  previewValidade.textContent = "Data de validade";
  previewResponsavel.textContent = "Nome do responsável";
  previewArmazenamento.textContent = "Condição escolhida";
  previewObservacoes.textContent = "Sem observações";
  mensagemFormulario.textContent = "";
  mensagemFormulario.className = "form-message";
}

if (botaoGerarPrevia) {
  botaoGerarPrevia.addEventListener("click", gerarPrevia);
}

if (botaoLimpar) {
  botaoLimpar.addEventListener("click", limparPrevia);
}
const itensChecklist = document.querySelectorAll('input[name="itemChecklist"]');
const checklistPontuacao = document.querySelector("#checklistPontuacao");
const checklistBarra = document.querySelector("#checklistBarra");
const checklistMensagem = document.querySelector("#checklistMensagem");
const formChecklist = document.querySelector("#formChecklist");

function atualizarChecklist() {
  if (!itensChecklist.length || !checklistPontuacao || !checklistBarra || !checklistMensagem) {
    return;
  }

  const totalItens = itensChecklist.length;
  let itensMarcados = 0;

  itensChecklist.forEach((item) => {
    if (item.checked) {
      itensMarcados += 1;
    }
  });

  const porcentagem = (itensMarcados / totalItens) * 100;

  checklistPontuacao.textContent = `${itensMarcados} de ${totalItens}`;
  checklistBarra.style.width = `${porcentagem}%`;

  if (itensMarcados === 0) {
    checklistMensagem.textContent = "Comece marcando os itens que já aparecem na etiqueta.";
  } else if (itensMarcados < totalItens) {
    checklistMensagem.textContent = "A etiqueta ainda precisa de ajustes antes de ser considerada completa.";
  } else {
    checklistMensagem.textContent = "Etiqueta completa. As informações principais foram conferidas.";
  }
}

if (itensChecklist.length) {
  itensChecklist.forEach((item) => {
    item.addEventListener("change", atualizarChecklist);
  });
}

if (formChecklist) {
  formChecklist.addEventListener("reset", () => {
    setTimeout(atualizarChecklist, 0);
  });
}