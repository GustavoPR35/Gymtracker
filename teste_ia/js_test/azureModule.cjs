const { ComputerVisionClient } = require('@azure/cognitiveservices-computervision');
const { ApiKeyCredentials } = require('@azure/ms-rest-js');
const fs = require('fs');

const subscriptionKey = '511ba7b7e2c34bf5bb02451639c3c4d4';
const endpoint = 'https://ti2-visao.cognitiveservices.azure.com/';

function criar_cliente_azure() {
    return new ComputerVisionClient(
        new ApiKeyCredentials({ inHeader: { 'Ocp-Apim-Subscription-Key': subscriptionKey } }),
        endpoint
    );
}

async function identificarProdutoCompleto(cliente, imagemPath) {
    try {
        const imageStream = () => fs.createReadStream(imagemPath);
        const result = await cliente.analyzeImageInStream(imageStream, { visualFeatures: ["Tags"] });
        return result.tags.map(tag => tag.name).join(" ");
    } catch (error) {
        console.error('Erro ao identificar o produto:', error);
        return null;
    }
}


async function extrairTextoTabela(cliente, imagemPath) {
    try {
        // Leia a imagem como um buffer antes de enviá-la
        const imageBuffer = fs.readFileSync(imagemPath);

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
        
            //console.log("Texto extraído bruto:", textoExtraido);
        
            // Formata a tabela nutricional a partir do texto extraído
            const tabelaNutricional = formatarTabelaNutricionalOCR(textoExtraido);
        
            //console.log("Tabela Nutricional:", tabelaNutricional);
        
            return tabelaNutricional;
        }
        

        console.error("Falha no OCR ou tabela não encontrada.");
        return {};
    } catch (error) {
        console.error("Erro ao extrair texto da tabela:", error);
        return {};
    }
}


function formatarTabelaNutricionalOCR(textoExtraido) {
    // Converte o texto em minúsculas para evitar problemas de comparação
    const texto = textoExtraido.toLowerCase();

    // Regex para capturar calorias, carboidratos, proteínas e gorduras
    const caloriasMatch = texto.match(/valor energético\s+([\d,]+)\s?kcal/i);
    const carboidratosMatch = texto.match(/carboidratos\s+([\d,]+)\s?g/i);
    const proteinasMatch = texto.match(/proteínas\s+([\d,]+)\s?g/i);
    const gordurasMatch = texto.match(/gorduras totais\s+([\d,]+)\s?g/i);

    // Mapeia os resultados para os campos da tabela
    return {
        calorias: caloriasMatch ? `${caloriasMatch[1]} kcal` : 'Não encontrado',
        carboidratos: carboidratosMatch ? `${carboidratosMatch[1]} g` : 'Não encontrado',
        proteinas: proteinasMatch ? `${proteinasMatch[1]} g` : 'Não encontrado',
        gorduras: gordurasMatch ? `${gordurasMatch[1]} g` : 'Não encontrado',
    };
}


module.exports = {
    criar_cliente_azure,
    identificarProdutoCompleto,
    extrairTextoTabela
};
