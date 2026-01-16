// URL da sua API no CrudCrud. Adicionamos /clientes para criar o banco de dados
const BASE_URL = 'https://crudcrud.com/api/93e09a9531ae4ef78a33627f7a762eb2/clientes';

// Selecionamos o formulário e a tabela pelos IDs que criamos no HTML
const form = document.getElementById('cliente-form');
const tabela = document.getElementById('lista-clientes');

/**
 * FUNÇÃO PARA BUSCAR E LISTAR CLIENTES (GET)
 * Essa função vai até a API, pega os dados e desenha na tabela.
 */
async function listarClientes() {
    try {
        // Faz a requisição para buscar os dados (GET)
        const response = await fetch(BASE_URL);
        
        // Se a resposta for 200 (Sucesso), processamos a lista
        if (response.ok) {
            const clientes = await response.json();
            
            // Limpa a tabela antes de preencher para não repetir dados antigos
            tabela.innerHTML = ''; 

            // Para cada cliente da lista, criamos uma nova linha na tabela
            clientes.forEach(cliente => {
                tabela.innerHTML += `
                    <tr>
                        <td>${cliente.nome}</td>
                        <td>${cliente.email}</td>
                        <td>
                            <button class="btn-excluir" onclick="excluirCliente('${cliente._id}')">Remover</button>
                        </td>
                    </tr>
                `;
            });
        }
    } catch (error) {
        console.error("Erro ao listar clientes:", error);
    }
}

/**
 * FUNÇÃO PARA CADASTRAR UM NOVO CLIENTE (POST)
 * Executa quando você clica no botão "Cadastrar Cliente"
 */
form.addEventListener('submit', async (event) => {
    // Impede que a página recarregue ao enviar o formulário
    event.preventDefault();

    // Captura os valores que você digitou nos inputs
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    // Cria o objeto que será enviado no formato JSON
    const novoCliente = { nome, email };

    try {
        // Envia os dados para a API usando o método POST
        const response = await fetch(BASE_URL, {
            method: 'POST',
            // Define o formato como JSON, conforme os exercícios que fizemos
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoCliente)
        });

        if (response.ok) {
            // ALERTA DE SUCESSO: Agora você terá um aviso visual!
            alert("Sucesso! O cliente foi salvo no servidor.");
            // Limpa o formulário para você digitar o próximo
            form.reset();
            // ATUALIZA A LISTA NA HORA para o nome aparecer na tabela
            listarClientes();
        }
    } catch (error) {
        alert("Erro ao tentar cadastrar.");
    }
});

/**
 * FUNÇÃO PARA EXCLUIR UM CLIENTE (DELETE)
 */
async function excluirCliente(id) {
    // Monta a URL específica: BASE_URL/ID_DO_CLIENTE
    const urlExclusao = `${BASE_URL}/${id}`;

    try {
        const response = await fetch(urlExclusao, {
            method: 'DELETE'
        });

        if (response.ok) {
            // Atualiza a tabela após remover o cliente
            listarClientes();
        }
    } catch (error) {
        console.error("Erro ao excluir:", error);
    }
}

// Chama a listagem assim que abrir a página para carregar quem já existe
listarClientes();