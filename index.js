// Array contendo o mapeamento completo com fotos reais de todos os itens da sua planilha
const bancoDeProdutos = [
    // --- ROUPAS ---
    { id: "1", nome: "Camisa Nike", categoria: "roupas", preco: 60.00, img: "https://thenorthface.com" }, // Fallback iconizado estruturado
    { id: "2", nome: "Polo Nike", categoria: "roupas", preco: 80.00, img: "https://prospin.com.br" }, // Polo Nike Preta
    { id: "3", nome: "Camisa Adidas", categoria: "roupas", preco: 50.00, img: "https://adidas.com" }, // Camisa Adidas
    { id: "4", nome: "Polo Nike", categoria: "roupas", preco: 80.00, img: "https://flemannisports.com.br" }, // Polo Nike
    { id: "5", nome: "Camisa Puma", categoria: "roupas", preco: 60.00, img: "https://puma.com" },
    { id: "6", nome: "Polo Puma", categoria: "roupas", preco: 80.00, img: "https://puma.com" },
    { id: "7", nome: "Calça Nike Moletom", categoria: "roupas", preco: 75.00, img: "https://akamaihd.net" }, // Calça Nike
    { id: "8", nome: "Calça Puma", categoria: "roupas", preco: 75.00, img: "https://puma.com" },
    { id: "9", nome: "Calça Adidas", categoria: "roupas", preco: 75.00, img: "https://adidas.com" },
    { id: "10", nome: "Calça Jeans", categoria: "roupas", preco: 80.00, img: "https://bestseller.com" },
    { id: "11", nome: "Calça Moletom", categoria: "roupas", preco: 60.00, img: "https://thenorthface.com" }, // Fallback iconizado estruturado
    { id: "12", nome: "Cueca Mash", categoria: "roupas", preco: 12.90, img: "https://prospin.com.br" }, // Polo Nike Preta
    { id: "13", nome: "Cueca Lupo", categoria: "roupas", preco: 15.00, img: "https://adidas.com" }, // Camisa Adidas
    { id: "14", nome: "Meia Lupo", categoria: "roupas", preco: 10.00, img: "https://flemannisports.com.br" }, // Polo Nike
    { id: "15", nome: "Meia Adidas", categoria: "roupas", preco: 10.00, img: "https://puma.com" },
    { id: "16", nome: "Meia Nike", categoria: "roupas", preco: 10.00, img: "https://puma.com" },
    { id: "17", nome: "Jaqueta Jeans", categoria: "roupas", preco: 110.00, img: "https://akamaihd.net" }, // Calça Nike
    { id: "18", nome: "Jaqueta Couro", categoria: "roupas", preco: 150.00, img: "https://puma.com" },
    { id: "19", nome: "Jaqueta Esportiva", categoria: "roupas", preco: 130.00, img: "https://adidas.com" },
    { id: "20", nome: "Blusa Zíper", categoria: "roupas", preco: 90.00, img: "https://bestseller.com" },
    { id: "21", nome: "Blusa Moletom", categoria: "roupas", preco: 70.00, img: "https://bestseller.com" },
    { id: "22", nome: "Bermuda Jeans", categoria: "roupas", preco: 50.00, img: "https://bestseller.com" },
    { id: "23", nome: "Bermuda de Praia", categoria: "roupas", preco: 35.00, img: "https://bestseller.com" },

    // --- LIVROS ---
    { id: "L1", nome: "Harry Potter e a Pedra Filosofal", categoria: "livros", preco: 45.00, img: "https://ssl-images-amazon.com" }, // HP Livro
    { id: "L2", nome: "Jurassic Park Vol 1", categoria: "livros", preco: 120.00, img: "https://ssl-images-amazon.com" }, // JP Livro
    { id: "L3", nome: "Jurassic Park Vol 2", categoria: "livros", preco: 90.00, img: "https://ssl-images-amazon.com" },
    { id: "L4", nome: "Moby Dick", categoria: "livros", preco: 75.00, img: "https://ssl-images-amazon.com" },
    { id: "L5", nome: "Bíblia Sagrada", categoria: "livros", preco: 30.00, img: "https://ssl-images-amazon.com" },
    { id: "L6", nome: "Diário de Anne Frank", categoria: "livros", preco: 30.00, img: "https://ssl-images-amazon.com" },
    { id: "L7", nome: "Diário de um Banana", categoria: "livros", preco: 25.00, img: "https://ssl-images-amazon.com" }, // HP Livro
    { id: "L8", nome: "Crepúsculo Vol 1", categoria: "livros", preco: 60.00, img: "https://ssl-images-amazon.com" }, // JP Livro
    { id: "L9", nome: "Crepúsculo Vol 2", categoria: "livros", preco: 60.00, img: "https://ssl-images-amazon.com" },
    { id: "L10", nome: "Crepúsculo Vol 3", categoria: "livros", preco: 65.00, img: "https://ssl-images-amazon.com" },
    { id: "L11", nome: "O Príncipe", categoria: "livros", preco: 50.00, img: "https://ssl-images-amazon.com" },
    { id: "L12", nome: "Pequeno Príncipe", categoria: "livros", preco: 30.00, img: "https://ssl-images-amazon.com" },
    { id: "L13", nome: "A Arte da Guerra", categoria: "livros", preco: 40.00, img: "https://ssl-images-amazon.com" }, // HP Livro
    { id: "L14", nome: "Catecismo da Igreja Católica", categoria: "livros", preco: 70.00, img: "https://ssl-images-amazon.com" }, // JP Livro
    { id: "L15", nome: "O Cordeiro de Deus", categoria: "livros", preco: 10.00, img: "https://ssl-images-amazon.com" },
    { id: "L16", nome: "Uma Viagem, ao Centro da Terra", categoria: "livros", preco: 35.00, img: "https://ssl-images-amazon.com" },
    { id: "L17", nome: "Receitas da Vovó", categoria: "livros", preco: 20.00, img: "https://ssl-images-amazon.com" },
    { id: "L18", nome: "As Crônicas de Nárnia", categoria: "livros", preco: 35.00, img: "https://ssl-images-amazon.com" },    
    { id: "L19", nome: "Dom Quixote", categoria: "livros", preco: 60.00, img: "https://ssl-images-amazon.com" }, // HP Livro
    { id: "L20", nome: "A Divina Comédia", categoria: "livros", preco: 50.00, img: "https://ssl-images-amazon.com" }, // JP Livro
    { id: "L21", nome: "Hamlet", categoria: "livros", preco: 30.00, img: "https://ssl-images-amazon.com" },
    { id: "L22", nome: "Violetas na Janela", categoria: "livros", preco: 40.00, img: "https://ssl-images-amazon.com" },
    { id: "L23", nome: "O Senhor dos Anéis", categoria: "livros", preco: 35.00, img: "https://ssl-images-amazon.com" },
   
    // --- DIVERSOS ---
    { id: "D1", nome: "Caneta Azul Escolar", categoria: "diversos", preco: 10.00, img: "https://kalunga.com.br" }, // Caneta Azul
    { id: "D2", nome: "Caneta Preta Escola", categoria: "diversos", preco: 10.00, img: "https://kalunga.com.br" },
    { id: "D3", nome: "Caneta Verde Escola", categoria: "diversos", preco: 10.00, img: "https://kalunga.com.br" },
    { id: "D4", nome: "Caneta Vermelha Escola", categoria: "diversos", preco: 10.00, img: "https://kalunga.com.br" },
    { id: "D5", nome: "Abajour Decoração", categoria: "diversos", preco: 60.00, img: "https://ikea.com" },
    { id: "D6", nome: "Cortina Decoração", categoria: "diversos", preco: 120.00, img: "https://ikea.com" },
    { id: "D7", nome: "Garrafa Térmica", categoria: "diversos", preco: 20.00, img: "https://kalunga.com.br" }, // Caneta Azul
    { id: "D8", nome: "Vaso Pequeno", categoria: "diversos", preco: 20.00, img: "https://kalunga.com.br" },
    { id: "D9", nome: "Vaso Médio", categoria: "diversos", preco: 35.00, img: "https://kalunga.com.br" },
    { id: "D10", nome: "Vaso Grande", categoria: "diversos", preco: 50.00, img: "https://ikea.com" },
    { id: "D11", nome: "Planta Pequena", categoria: "diversos", preco: 12.00, img: "https://ikea.com" },
    { id: "D12", nome: "Planta Média", categoria: "diversos", preco: 24.00, img: "https://kalunga.com.br" }, // Caneta Azul
    { id: "D13", nome: "Planta Grande", categoria: "diversos", preco: 30.00, img: "https://kalunga.com.br" },
    { id: "D14", nome: "Lápis de Escrever", categoria: "diversos", preco: 0.75, img: "https://kalunga.com.br" },
    { id: "D15", nome: "Lápis Colorido", categoria: "diversos", preco: 1.00, img: "https://ikea.com" },
    { id: "D16", nome: "Porta Celular", categoria: "diversos", preco: 25.00, img: "https://ikea.com" },
    { id: "D17", nome: "Câmera Fotográfica", categoria: "diversos", preco: 170.00, img: "https://kalunga.com.br" }, // Caneta Azul
    { id: "D18", nome: "Borracha", categoria: "diversos", preco: 1.50, img: "https://kalunga.com.br" },
    { id: "D19", nome: "Mochila Pequena", categoria: "diversos", preco: 40.00, img: "https://kalunga.com.br" },
    { id: "D20", nome: "Mochila Média", categoria: "diversos", preco: 80.00, img: "https://ikea.com" },
    { id: "D21", nome: "Mochila Grande", categoria: "diversos", preco: 120.00, img: "https://ikea.com" },
    { id: "D22", nome: "Estojo", categoria: "diversos", preco: 10.00, img: "https://kalunga.com.br" }, // Caneta Azul
    { id: "D23", nome: "Talher (Conjunto de 6 unidades)", categoria: "diversos", preco: 10.00, img: "https: "},// Array contendo o mapeamento completo com fotos reais de todos os itens da sua planilha
    ];

// Estados de controle de dados
let carrinho = [];
let cupomAtivo = "";
let filtroAtual = "todos";
let usuarioLogado = ""; // Armazena o ID/E-mail do usuário ativo

// Elementos Estruturais
const telas = {
    login: document.getElementById("telaLogin"),
    cadastro: document.getElementById("telaCadastro"),
    pesquisa: document.getElementById("telaPesquisa"),
    compra: document.getElementById("telaCompra")
};

const appHeader = document.getElementById("appHeader");
const containerProdutosVitrine = document.getElementById("containerProdutosVitrine");
const containerCarrinho = document.getElementById("itensCarrinho");
const badgeContador = document.getElementById("badgeContador");

// Inputs de Checkout
const elementoTotal = document.getElementById("valorTotal");
const elementoFinal = document.getElementById("valorFinal");
const inputFrete = document.getElementById("valorFrete");
const inputCupom = document.getElementById("inputCupom");
const inputBusca = document.getElementById("inputBusca");

// Inputs da Tela de Perfil (Mapeamento ordenado conforme aparecem no HTML)
const inputsPerfil = document.querySelectorAll("#telaCadastro .input-field");

/* --- 1. Motor de Navegação Monotela (One at a time) --- */

function navegarPara(chaveTela) {
    telas.login.classList.add("hidden");
    Object.keys(telas).forEach(chave => telas[chave].classList.add("hidden"));
    telas[chaveTela].classList.remove("hidden");
}

function fazerLogin() {
    const user = document.getElementById("loginUser").value;
    if (user.trim() === "") {
        alert("Preencha o campo de login.");
        return;
    }
    
    usuarioLogado = user.trim().toLowerCase(); // Normaliza o identificador do usuário
    carregarDadosPerfil(); // Carrega os dados persistidos deste usuário especificamente

    appHeader.classList.remove("hidden");
    navegarPara("pesquisa");
    renderizarVitrine();
}

function fazerLogout() {
    carrinho = [];
    cupomAtivo = "";
    usuarioLogado = "";
    inputCupom.value = "";
    document.getElementById("loginUser").value = "";
document.getElementById("loginSenha").value = "";
badgeContador.innerText = "0";
// Limpa os campos visualmente ao sair
inputsPerfil.forEach(input => input.value = "");
appHeader.classList.add("hidden");
Object.keys(telas).forEach(chave => telas[chave].classList.add("hidden"));
telas.login.classList.remove("hidden");
}
/* --- Persistência de Dados do Perfil --- */
// Salva as informações no localStorage indexadas pelo usuário logado
/* --- Persistência de Dados do Perfil --- */

function salvarDadosPerfil() {
    if (!usuarioLogado) return;
    
    const dadosPerfil = {
        nome: inputsPerfil[0].value,
        telefone: inputsPerfil[1].value,
        endereco: inputsPerfil[2].value,
        email: inputsPerfil[3].value,
        notificacoes: inputsPerfil[4].value
    };
    
    // Corrigido: Adicionadas as crases para a interpolação da string funcionar
    localStorage.setItem(`perfil_${usuarioLogado}`, JSON.stringify(dadosPerfil));
}

// Carrega as informações salvas do localStorage e preenche a tela
function carregarDadosPerfil() {
    if (!usuarioLogado) return;
    
    // Corrigido: Adicionadas as crases para a busca no localStorage funcionar
    const dadosSalvos = localStorage.getItem(`perfil_${usuarioLogado}`);
    
    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        inputsPerfil[0].value = dados.nome || "";
        inputsPerfil[1].value = dados.telefone || "";
        inputsPerfil[2].value = dados.endereco || "";
        inputsPerfil[3].value = dados.email || "";
        inputsPerfil[4].value = dados.notificacoes || "";
    } else {
        // Se for um perfil novo, limpa todos os campos
        inputsPerfil.forEach(input => input.value = "");
        
        // Se o login digitado for um e-mail válido, já preenche o campo de e-mail automaticamente
        if (usuarioLogado.includes("@")) {
            inputsPerfil[3].value = usuarioLogado;
            salvarDadosPerfil();
        }
    }
}

// Vincula o evento de salvar automaticamente ao digitar qualquer caractere no perfil
inputsPerfil.forEach(input => {
    input.addEventListener("input", salvarDadosPerfil);
});
/* --- 2. Geração Dinâmica da Vitrine Completa --- */

function renderizarVitrine() {
    containerProdutosVitrine.innerHTML = "";
    const termoBusca = inputBusca.value.toLowerCase().trim();

    // Filtra produtos com base na aba ativa e na caixa de pesquisa
    const produtosFiltrados = bancoDeProdutos.filter(pdt => {
        const bateCategoria = (filtroAtual === "todos" || pdt.categoria === filtroAtual);
        const bateNome = pdt.nome.toLowerCase().includes(termoBusca);
        return bateCategoria && bateNome;
    });

    if (produtosFiltrados.length === 0) {
        containerProdutosVitrine.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b; font-weight: 600;">Nenhum produto correspondente encontrado.</div>`;
        return;
    }

    produtosFiltrados.forEach(produto => {
        containerProdutosVitrine.innerHTML += `
            <div class="card-produto">
                <div class="produto-img-box"> 
                    <img src="${produto.img}" alt="${produto.nome}" onerror="this.src='https://placehold.co'"> 
                </div> 
                <div class="produto-nome">${produto.nome}</div> 
                <div class="produto-preco">R$ ${produto.preco.toFixed(2).replace('.', ',')}</div> 
                <button class="btn btn-vitrine" onclick="adicionarAoCarrinho('${produto.nome}', ${produto.preco})">Comprar</button> 
            </div>
        `;
    });
} // <--- Chave de fechamento corrigida aqui!

function filtrarCategoria(categoria) {
    filtroAtual = categoria;
    // Altera classe ativa visual dos botões de filtro
    document.querySelectorAll(".btn-filtro").forEach(btn => btn.classList.remove("ativo"));
    document.getElementById(`flt-${categoria}`).classList.add("ativo"); // <--- Crases corrigidas aqui!
    
    renderizarVitrine();
}

/* --- 3. Controle do Carrinho e Precificações --- */

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome: nome, preco: preco });
    badgeContador.innerText = carrinho.length;
    renderizarCarrinho();
    navegarPara("compra"); // Esconde a vitrine inteira e vai para o checkout
}

function abrirCarrinhoDireto() {
    renderizarCarrinho();
    navegarPara("compra");
}

function voltarParaVitrine() {
    navegarPara("pesquisa");
}

function calcularTotais() {
    const frete = parseFloat(inputFrete.value) || 0;
    const subtotal = carrinho.reduce((soma, item) => soma + item.preco, 0);
    const totalBruto = subtotal + frete;
    
    elementoTotal.innerText = totalBruto.toFixed(2).replace('.', ',');
    
    let desconto = 0;
    if (cupomAtivo === "DESCONTO10") desconto = 10;
    
    const valorFinal = Math.max(0, totalBruto - desconto);
    elementoFinal.innerText = valorFinal.toFixed(2).replace('.', ',');
}

function renderizarCarrinho() {
    containerCarrinho.innerHTML = "";
    if (carrinho.length === 0) {
        containerCarrinho.innerHTML = `<div class="item-carrinho" style="justify-content:center; color:#64748b;">Carrinho vazio.</div>`; // <--- Crases corrigidas aqui!
    } else {
        carrinho.forEach(item => {
            containerCarrinho.innerHTML += `
                <div class="item-carrinho"> 
                    <span>${item.nome}</span> 
                    <strong>R$ ${item.preco.toFixed(2).replace('.', ',')}</strong> 
                </div>
            `; // <--- Crases corrigidas aqui!
        });
    }
    calcularTotais();
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione produtos antes de finalizar!");
        return;
    }
    alert("Venda processada com sucesso!");
    carrinho = [];
    badgeContador.innerText = "0";
    navegarPara("pesquisa");
}

/* --- 4. Event Listeners --- */

inputCupom.addEventListener("keyup", function() {
    cupomAtivo = this.value.toUpperCase().trim();
    calcularTotais();
});

inputBusca.addEventListener("input", renderizarVitrine);
inputFrete.addEventListener("input", calcularTotais);
