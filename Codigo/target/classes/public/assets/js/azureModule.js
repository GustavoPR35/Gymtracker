import { ComputerVisionClient } from '@azure/cognitiveservices-computervision';
import { ApiKeyCredentials } from '@azure/ms-rest-js';
import fs from 'fs';

const subscriptionKey = '511ba7b7e2c34bf5bb02451639c3c4d4';
const endpoint = 'https://ti2-visao.cognitiveservices.azure.com/';

/**
 * Cria o cliente Azure para acessar os serviços de visão computacional.
 * @returns {ComputerVisionClient} Cliente configurado.
 */
export function criar_cliente_azure() {
    return new ComputerVisionClient(
        new ApiKeyCredentials({ inHeader: { 'Ocp-Apim-Subscription-Key': subscriptionKey } }),
        endpoint
    );
}

/**
 * Identifica tags e características de um produto em uma imagem.
 * @param {ComputerVisionClient} cliente - Cliente Azure.
 * @param {string} imagemPath - Caminho para a imagem.
 * @returns {string|null} Tags do produto extraídas.
 */
export async function identificarProdutoCompleto(cliente, imagemPath) {
    try {
        console.log("Identificando produto na imagem:", imagemPath);
        const imageStream = () => fs.createReadStream(imagemPath);
        const result = await cliente.analyzeImageInStream(imageStream, { visualFeatures: ["Tags"] });
        return result.tags.map(tag => tag.name).join(" ");
    } catch (error) {
        console.error('Erro ao identificar o produto:', error);
        return null;
    }
}

/**
 * Extrai texto de uma tabela nutricional em uma imagem.
 * @param {ComputerVisionClient} cliente - Cliente Azure.
 * @param {string} imagemPath - Caminho para a imagem.
 * @returns {Object} Tabela nutricional formatada.
 */
export async function extrairTextoTabela(cliente, imagemPath) {
    try {
        const imageBuffer = fs.readFileSync(imagemPath); // Lê a imagem como buffer

        const result = await cliente.readInStream(imageBuffer); // Envia o buffer diretamente
        const operationLocation = result.operationLocation;

        let response;
        do {
            response = await cliente.getReadResult(operationLocation.split('/').pop());
            await new Promise(resolve => setTimeout(resolve, 1000)); // Aguarda 1 segundo
        } while (response.status === "notStarted" || response.status === "running");

        if (response.status === "succeeded") {
            const textoExtraido = response.analyzeResult.readResults
                .map(page => page.lines.map(line => line.text).join('\n'))
                .join('\n');

            // Formata a tabela nutricional a partir do texto extraído
            const tabelaNutricional = formatarTabelaNutricionalOCR(textoExtraido);

            return tabelaNutricional;
        }

        console.error("Falha no OCR ou tabela não encontrada.");
        return {};
    } catch (error) {
        console.error("Erro ao extrair texto da tabela:", error);
        return {};
    }
}

/**
 * Formata a tabela nutricional extraída do OCR.
 * @param {string} textoExtraido - Texto bruto extraído pela IA.
 * @returns {Object} Tabela nutricional formatada.
 */
function formatarTabelaNutricionalOCR(textoExtraido) {
    const texto = textoExtraido.toLowerCase();

    // Regex para capturar calorias, carboidratos, proteínas e gorduras
    const caloriasMatch = texto.match(/valor energético\s+([\d,]+)\s?kcal/i);
    const carboidratosMatch = texto.match(/carboidratos\s+([\d,]+)\s?g/i);
    const proteinasMatch = texto.match(/proteínas\s+([\d,]+)\s?g/i);
    const gordurasMatch = texto.match(/gorduras totais\s+([\d,]+)\s?g/i);

    return {
        calorias: caloriasMatch ? `${caloriasMatch[1]} kcal` : 'Não encontrado',
        carboidratos: carboidratosMatch ? `${carboidratosMatch[1]} g` : 'Não encontrado',
        proteinas: proteinasMatch ? `${proteinasMatch[1]} g` : 'Não encontrado',
        gorduras: gordurasMatch ? `${gordurasMatch[1]} g` : 'Não encontrado',
    };
}



