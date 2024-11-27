import readline from 'readline';
import { criar_cliente_azure, identificarProdutoCompleto, extrairTextoTabela } from './azureModule.cjs';
import { buscarProdutoPorNome } from './openFoodFactsModule.cjs';
import { simplificarNome, traduzirParaPortugues, formatarTabelaNutricional } from './inputModule.cjs';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function capturarEntrada(tipoEntrada) {
    return new Promise((resolve) => {
        if (tipoEntrada === 'imagem') {
            rl.question("Insira o caminho para a imagem: ", (imagemPath) => {
                resolve({ tipo: 'imagem', valor: imagemPath });
            });
        } else {
            rl.question("Digite o nome do alimento: ", (texto) => {
                resolve({ tipo: 'texto', valor: texto });
            });
        }
    });
}

async function main() {
    const cliente = criar_cliente_azure();

    rl.question("Escolha o tipo de entrada:\n1 - Texto\n2 - Imagem\nOpção: ", async (opcaoInicial) => {
        let entrada;
        if (opcaoInicial === '1') {
            entrada = await capturarEntrada('texto');
            const produto = await buscarProdutoPorNome(entrada.valor);
            if (produto) {
                console.log("Produto encontrado:", produto.product_name);
                const tabelaFormatada = formatarTabelaNutricional(produto.nutriments);
                console.log("Tabela Nutricional:", tabelaFormatada);
            } else {
                console.log("Produto não encontrado no Open Food Facts.");
            }
            rl.close();
        } else if (opcaoInicial === '2') {
            rl.question("Escolha uma opção:\n1 - Enviar uma imagem do alimento\n2 - Enviar uma tabela nutricional\n3 - Enviar uma imagem de alimento com tabela\nOpção: ", async (opcaoImagem) => {
                entrada = await capturarEntrada('imagem');
                const imagemPath = entrada.valor;

                if (opcaoImagem === '1') {
                    const nomeProduto = await identificarProdutoCompleto(cliente, imagemPath);
                    const nomeSimplificado = await simplificarNome(nomeProduto);
                    const produto = await buscarProdutoPorNome(nomeSimplificado);
                    if (produto) {
                        console.log("Produto encontrado:", produto.product_name);
                        const tabelaFormatada = formatarTabelaNutricional(produto.nutriments);
                        console.log("Tabela Nutricional via OpenFoodFacts:", tabelaFormatada);
                    } else {
                        console.log("Produto não reconhecido.");
                    }

                } else if (opcaoImagem === '2') {
                    const tabelaNutricional = await extrairTextoTabela(cliente, imagemPath);
                    //const tabelaFormatada = await traduzirParaPortugues(formatarTabelaNutricional(tabelaNutricional));
                    //console.log("Tabela Nutricional:", tabelaFormatada);
                    if (tabelaNutricional) {
                        console.log("Tabela Nutricional via OCR:", tabelaNutricional);
                    } else {
                        console.log("Tabela Nutricional não reconhecida.");
                    }

                    rl.close();

                } else if (opcaoImagem === '3') {
                    const nomeProduto = await identificarProdutoCompleto(cliente, imagemPath);
                    const nomeSimplificado = await simplificarNome(nomeProduto);
                    
                    const tabelaNutricional = await extrairTextoTabela(cliente, imagemPath);
                    //const tabelaFormatada = await traduzirParaPortugues(formatarTabelaNutricional(tabelaNutricional));
                    //console.log("Tabela Nutricional:", tabelaFormatada);
                    if (tabelaNutricional) {
                        console.log("Tabela Nutricional via OCR:", tabelaNutricional);
                    } else {
                        console.log("Tabela Nutricional não reconhecida via OCR.");
                        const produto = await buscarProdutoPorNome(nomeSimplificado);
                        if (produto) {
                            console.log("Produto encontrado:", produto.product_name);
                            const tabelaFormatada = formatarTabelaNutricional(produto.nutriments);
                            console.log("Tabela Nutricional via OpenFoodFacts:", tabelaFormatada);
                        } else {
                            console.log("Produto não reconhecido.");
                        }
                    }
                    
                    rl.close();
                } else {
                    console.log("Opção inválida.");
                    rl.close();
                }
            });
        } else {
            console.log("Opção inválida.");
            rl.close();
        }
    });
}

main();
