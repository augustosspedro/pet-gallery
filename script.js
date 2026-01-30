const grid = document.getElementById('grid-animais');
const btn = document.getElementById('btn-refresh');
const modal = document.getElementById('modal');
const imgAmpliada = document.getElementById('img-ampliada');

// Usando as APIs estáveis para garantir que não haja erro de carregamento
async function carregarGaleria() {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Buscando fofura...</p>";

    try {
        // Buscamos 6 de cada para manter a proporção 50/50
        const [resDogs, resCats] = await Promise.all([
            fetch('https://dog.ceo/api/breeds/image/random/6'),
            fetch('https://api.thecatapi.com/v1/images/search?limit=6')
        ]);

        const dataDogs = await resDogs.json();
        const dataCats = await resCats.json();

        // Padronizando os objetos para terem a mesma estrutura
        const dogs = dataDogs.message.map(url => ({ url }));
        const cats = dataCats.map(item => ({ url: item.url }));

        // Junta tudo e embaralha a ordem
        const listaMisturada = [...dogs, ...cats].sort(() => Math.random() - 0.5);

        grid.innerHTML = "";

        listaMisturada.forEach(item => {
            const div = document.createElement('div');
            div.className = 'card-animal';
            
            const img = document.createElement('img');
            img.src = item.url;
            img.alt = "Animal fofo";
            
            // Função para ampliar ao clicar
            div.onclick = () => {
                modal.style.display = "flex";
                imgAmpliada.src = item.url;
            };

            div.appendChild(img);
            grid.appendChild(div);
        });

    } catch (erro) {
        console.error("Erro:", erro);
        grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Erro ao carregar fotos. Tente novamente.</p>";
    }
}

// Fecha o modal ao clicar no X ou fora da imagem
function fecharModal() {
    modal.style.display = "none";
}

// Inicia a galeria
carregarGaleria();

// Botão de atualizar
btn.addEventListener('click', carregarGaleria);