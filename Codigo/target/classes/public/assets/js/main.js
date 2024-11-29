import {
    criar_cliente_azure,
    identificarProdutoCompleto,
    extrairTextoTabela,
} from './azureModule.js';
import { buscarProdutoPorNome } from './openFoodFactsModule.js';
import { simplificarNome, formatarTabelaNutricional } from './inputModule.js';
import { processarEntradaDeImagem } from './main.js';

const args = process.argv.slice(2);
const caminhoImagem = args[0];
const tipoImagem = args[1];


// Cria uma instância do cliente Azure para ser reutilizada
const clienteAzure = criar_cliente_azure();

/**
 * Processa a entrada de texto fornecida para identificar um produto.
 * @param {string} texto - Texto descritivo do produto.
 * @returns {Object} Resultado contendo o nome do produto e tabela nutricional.
 */
export async function processarEntradaDeTexto(texto) {
    console.log(`Processando texto: ${texto}`);
    try {
        const produto = await buscarProdutoPorNome(texto);
        if (produto) {
            const tabelaFormatada = formatarTabelaNutricional(produto.nutriments);
            return { nome: produto.product_name, tabela: tabelaFormatada };
        }
        return { erro: "Produto não encontrado no Open Food Facts." };
    } catch (error) {
        console.error('Erro ao processar entrada de texto:', error);
        return { erro: 'Erro ao processar entrada de texto.' };
    }
}

/**
 * Processa a imagem fornecida para identificar produto e/ou tabela nutricional.
 * @param {string} imagemPath - Caminho ou blob da imagem.
 * @param {string} tipoImagem - Tipo de imagem: 'alimento', 'tabela', ou 'alimento_e_tabela'.
 * @returns {Object} Resultado contendo o nome do produto e/ou tabela nutricional.
 */
export async function processarEntradaDeImagem(imagemPath, tipoImagem) {
    console.log(`Processando imagem do tipo: ${tipoImagem}`);
    try {
        if (tipoImagem === 'alimento') {
            const nomeProduto = await identificarProdutoCompleto(clienteAzure, imagemPath);
            const nomeSimplificado = await simplificarNome(nomeProduto);
            const produto = await buscarProdutoPorNome(nomeSimplificado);
            if (produto) {
                const tabelaFormatada = formatarTabelaNutricional(produto.nutriments);
                return { nome: produto.product_name, tabela: tabelaFormatada };
            }
            return { erro: "Produto não reconhecido ou não encontrado no Open Food Facts." };

        } else if (tipoImagem === 'tabela') {
            const tabelaNutricional = await extrairTextoTabela(clienteAzure, imagemPath);
            if (tabelaNutricional) {
                return { tabela: tabelaNutricional };
            }
            return { erro: "Tabela Nutricional não reconhecida." };

        } else if (tipoImagem === 'alimento_e_tabela') {
            const nomeProduto = await identificarProdutoCompleto(clienteAzure, imagemPath);
            const nomeSimplificado = await simplificarNome(nomeProduto);
            const tabelaNutricional = await extrairTextoTabela(clienteAzure, imagemPath);

            return {
                nome: nomeSimplificado || "Produto não reconhecido.",
                tabela: tabelaNutricional || "Tabela não reconhecida.",
            };
        }
        return { erro: "Tipo de imagem inválido." };
    } catch (error) {
        console.error('Erro ao processar entrada de imagem:', error);
        return { erro: 'Erro ao processar imagem.' };
    }
}

/**
 * Função principal para ser usada em testes ou debugging.
 */
async function main() {
    console.log("Iniciando testes de IA...");

    // Teste com entrada de texto
    const textoTeste = "Suco de Laranja";
    const resultadoTexto = await processarEntradaDeTexto(textoTeste);
    console.log("Resultado do processamento de texto:", resultadoTexto);

    // Teste com imagem de alimento
    const caminhoImagemTeste = "./Codigo/src/main/java/ia/fotos/refri.png";
    const resultadoImagem = await processarEntradaDeImagem(caminhoImagemTeste, 'alimento');
    console.log("Resultado do processamento de imagem:", resultadoImagem);
}

// Descomente esta linha para testes manuais diretamente no main.js
main();
