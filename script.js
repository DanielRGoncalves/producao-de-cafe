const inputMedidas = document.getElementById("medidas-colhidas");
const inputPagamento = document.getElementById("pagamento-medida");
const inputCustoExtra = document.getElementById("custos-extras");
const inputPreco = document.getElementById("preco");
const btnCalcular = document.getElementById("btn-calcular");
const resultado = document.getElementById("resultado-tela");

btnCalcular.addEventListener("click", function () {
  const medidas = Number(inputMedidas.value);
  const pagamento = Number(inputPagamento.value);
  const extra = Number(inputCustoExtra.value);
  const preco = Number(inputPreco.value);
  const quantidadeSacas = medidas / 20;
  const custoTotalDaOperacao = medidas * pagamento + extra;

  const custoSaca = custoTotalDaOperacao / quantidadeSacas;

  const faturamento = preco * quantidadeSacas;
  const lucroFinal = faturamento - custoTotalDaOperacao;

  const textoFinal = `Resumo da Colheita: Foram produzidas ${quantidadeSacas} sacas limpas, com um custo de produção de R$ ${custoSaca.toFixed(2)} por saca. O faturamento bruto esperado é de R$ ${faturamento.toFixed(2)}, resultando em um lucro líquido de R$ ${lucroFinal.toFixed(2)}.`;

  resultado.textContent = textoFinal;
});
