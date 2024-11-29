async function loadFetch() {
    const { default: fetch } = await import('node-fetch');
    return fetch;
}

function calcularSimilaridade(a, b) {
    const setA = new Set(a.toLowerCase().split(" "));
    const setB = new Set(b.toLowerCase().split(" "));
    const intersecao = [...setA].filter(x => setB.has(x)).length;
    return intersecao / Math.max(setA.size, setB.size);
}

async function buscarProdutoPorNome(nomeProduto) {
    const fetch = await loadFetch();
    let similaridadeMaxima = 0;
    let produtoMaisSimilar = null;

    console.log(`Iniciando pesquisa de '${nomeProduto}' no Open Food Facts Mundial...`);

    for (let pagina = 1; pagina <= 3; pagina++) {
        console.log(`Pesquisando na página ${pagina}...`);
        const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${nomeProduto}&page=${pagina}&json=1`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.products || data.products.length === 0) {
            console.log("Nenhum produto encontrado.");
            break;
        }

        for (const produto of data.products) {
            const nomeProdutoBanco = produto.product_name || "";
            const similaridade = calcularSimilaridade(nomeProduto, nomeProdutoBanco);

            if (similaridade > similaridadeMaxima) {
                similaridadeMaxima = similaridade;
                produtoMaisSimilar = produto;
            }

            if (similaridadeMaxima >= 0.9) {
                return produtoMaisSimilar;
            }
        }
    }

    return produtoMaisSimilar;
}

// Exportando as funções para ESM
export { loadFetch, calcularSimilaridade, buscarProdutoPorNome };
