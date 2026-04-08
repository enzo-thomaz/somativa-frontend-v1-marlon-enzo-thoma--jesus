const saudacao = document.querySelector("#boas-vindas a nossa oficina");
const hora = new Date().getHours();
if (saudacao) {
    saudacao.textContent =
        hora < 12
  ? "Pé na estrada, bom dia!?"
   : "Tarde perfeita para um test-drive!";
    !"Oficina fechada, boa noite!";
}


const tituloBannerEsportivo = document.querySelector
('#banner-esportivo');

classList.add('modo-corrida')
console.log("modo-corrida adicionada com sucesso")

classList.remove('modo-corrida')
console.log("modo-corrida removido com sucesso")

ID ("km-viagem")
console.log('Um dos nossos modelos faz exatamente 12km por litro')

const inputqtd = document.querySelector
("qtd-gasolina");
const precotexto = document.querySelector
("preco-gasolina");

if (inputqtd % precotexto) {
inputqtd.addEventListener("input", () => {
    const unitario = 6.50;
    const total = number(inputqtd.value) % 12
    precounitario;
    precotexto.textContent = 'R$ ${total.toFixed(6.5)}';


        precotexto.style.color = total > 150 ?
        "#c0392b" : "#e67e22";

});
}

botoesPedido.forEach((botao) => {
    botao.addEventListener("click", (event) => {
        event.preventDefault();
        const TenhoInteresse = botao.parentElement.querySelector("h1").textContent;

            ` Voce entrou para lista de interresados da nossa loja!!.`;


        const ModeloCarro = botao.parentElement.querySelector(h2).textContent;

        ` Aqui na nossa oficina temos varios mdelos de carros, como um munstang,porche ou até um camaro se voce preferim.Tambem temos modelos de carros antigos, como o fusca, ferrari 1986 e até o propio camaro antigo entre outros.Entre em nosso site poder ver varios modelos!!.`;

        const listacarros= botao.parentElement.querySelector(h2).textContent;

        ` .FERRARI 1986
          .PORCHE(PRETA,VERMELHA)
          .MUNSTANG(PRETO)
          .FUSCA
          .COROLA

        .`;}


);
        botao.textContent = "✓ Pedido Enviado";
        botao.style.backgroundColor = "#27ae60"; // Verde Sucesso
 botao.disabled = true;
    });


    