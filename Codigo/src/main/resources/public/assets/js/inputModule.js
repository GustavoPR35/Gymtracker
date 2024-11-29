// Importação necessária para utilizar o fetch
async function loadFetch() {
    const { default: fetch } = await import('node-fetch');
    return fetch;
}

// Função para simplificar o nome usando um modelo de sumarização
async function simplificarNome(descricao) {
    // Configure o ambiente para desativar logs do ONNXRuntime
    process.env['ONNX_LOG_LEVEL'] = 'FATAL';

    // Importa o pipeline do Xenova Transformers
    const { pipeline } = await import('@xenova/transformers');

    console.log("Carregando modelo de sumarização...");
    const summarizer = await pipeline('summarization', 'Xenova/t5-base'); // Cria pipeline de sumarização
    const resposta = await summarizer(descricao, { max_length: 10, min_length: 2 }); // Limita o tamanho da saída
    
    console.log(`Nome descrição: ${descricao}`);
    console.log(`Nome simplificado pelo summarizer: ${resposta[0].summary_text}`);

    // Processa o nome simplificado
    const nome_parcial = resposta[0].summary_text;
    const nome_parcial_lista = nome_parcial.split(/\s+/); // Usa regex para tratar múltiplos espaços
    const nome_pronto = nome_parcial_lista.slice(0, -1).join(' ');

    console.log(`Nome simplificado e pronto: ${nome_pronto}`);
    
    return nome_pronto;
}

// Função para traduzir texto para português usando a API do Google Translate
async function traduzirParaPortugues(texto) {
    try {
        const fetch = await loadFetch();
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(texto)}`);
        const data = await response.json();
        return data[0][0][0];
    } catch (error) {
        console.error('Erro ao traduzir o texto:', error);
        return texto;
    }
}

// Função para formatar a tabela nutricional a partir dos nutrientes
async function formatarTabelaNutricional(nutrientes) {
    if (!nutrientes) {
        console.log("Nenhuma informação nutricional disponível.");
        return;
    }

    const tabelaNutricional = {
        calorias: nutrientes["energy-kcal_100g"] || "Não informado",
        carboidratos: nutrientes["carbohydrates_100g"] || "Não informado",
        proteinas: nutrientes["proteins_100g"] || "Não informado",
        gorduras: nutrientes["fat_100g"] || "Não informado"
    };

    return tabelaNutricional;
}

// Exporta as funções no formato ESM
export { simplificarNome, traduzirParaPortugues, formatarTabelaNutricional };
