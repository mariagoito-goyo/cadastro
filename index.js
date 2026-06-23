const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let produtos = [];

console.log("--- Sistema de Cadastro de Produtos ---");

function cadastrarProduto() {
    rl.question("\nNome do produto: ", (nome) => {
        if (!nome.trim()) {
            console.log("❌ O nome não pode ser vazio.");
            return cadastrarProduto();
        }

        rl.question(`Preço de '${nome}': R$ `, (precoInput) => {
            let preco = parseFloat(precoInput.replace(',', '.'));

            if (isNaN(preco) || preco < 0) {
                console.log("❌ Preço inválido.");
                return cadastrarProduto();
            }

            produtos.push({ nome: nome.trim(), preco: preco });
            console.log(`✅ '${nome}' cadastrado!`);

            perguntarSeContinua();
        });
    });
}

function perguntarSeContinua() {
    rl.question("\nDeseja cadastrar outro produto? (S/N): ", (resposta) => {
        let opcao = resposta.trim().toUpperCase();

        if (opcao === 'S') {
            cadastrarProduto();
        } else if (opcao === 'N') {
            exibirRelatorioFinal();
            rl.close();
        } else {
            console.log("❌ Digite S para Sim ou N para Não.");
            perguntarSeContinua();
        }
    });
}

function exibirRelatorioFinal() {
    console.log("\n=========================================");
    console.log("           RELATÓRIO FINAL               ");
    console.log("=========================================");

    let total = produtos.length;
    console.log(`● Quantidade de produtos cadastrados: ${total}`);

    if (total === 0) {
        console.log("=========================================");
        return;
    }

    let somaPrecos = 0;
    let maisCaro = produtos[0];
    let maisBarato = produtos[0];

    for (let i = 0; i < produtos.length; i++) {
        somaPrecos += produtos[i].preco;

        if (produtos[i].preco > maisCaro.preco) maisCaro = produtos[i];
        if (produtos[i].preco < maisBarato.preco) maisBarato = produtos[i];
    }

    let media = somaPrecos / total;

    console.log(`● Valor médio dos produtos: R$ ${media.toFixed(2)}`);
    console.log(`● Produto mais caro: ${maisCaro.nome} (R$ ${maisCaro.preco.toFixed(2)})`);
    console.log(`● Produto mais barato: ${maisBarato.nome} (R$ ${maisBarato.preco.toFixed(2)})`);
    console.log("=========================================");
}

cadastrarProduto();