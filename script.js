// ==========================================
// 1. BANCO DE DADOS (MANTIDO ORIGINAL)
// ==========================================
const combosExclusivos = [
    { id: 1, titulo: "Urban Elegance", estilo: "urbano", imovel: { nome: "Loft Industrial Vila Olímpia", preco: 950000, imagem: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" }, veiculo: { nome: "BMW 320i", preco: 300000, imagem: "https://images.unsplash.com/photo-1633080471768-51e46157f679?w=800" }, descontoPercentual: 12 },
    { id: 2, titulo: "Deep Forest Retreat", estilo: "floresta", imovel: { nome: "Cabaña de Vidro na Mantiqueira", preco: 1500000, imagem: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800" }, veiculo: { nome: "Ford Raptor", preco: 650000, imagem: "https://images.unsplash.com/photo-1711512302274-8aafe96481bb?w=800" }, descontoPercentual: 10 },
    { id: 3, titulo: "Ocean Front Luxury", estilo: "maritimo", imovel: { nome: "Villa em Angra dos Reis", preco: 8500000, imagem: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800" }, veiculo: { nome: "Lancha Azimut 40", preco: 2800000, imagem: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800" }, descontoPercentual: 15 },
    { id: 4, titulo: "Modern Family Hub", estilo: "moderno", imovel: { nome: "Casa Inteligente em Alphaville", preco: 3200000, imagem: "https://plus.unsplash.com/premium_photo-1661883964999-c1bcb57a7357?q=80&w=1128&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }, veiculo: { nome: "Tesla Model X", preco: 800000, imagem: "https://images.unsplash.com/photo-1587304878169-505d63fd6b0c?w=800" }, descontoPercentual: 8 },
    { id: 5, titulo: "The Gold Standard", estilo: "luxuoso", imovel: { nome: "Mansão Suspensa em Dubai", preco: 15000000, imagem: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800" }, veiculo: { nome: "Rolls-Royce Spectre", preco: 3500000, imagem: "https://images.unsplash.com/photo-1522255272218-7ac5249be344?w=800" }, descontoPercentual: 10 },
    { id: 6, titulo: "Alpine Sanctuary", estilo: "floresta", imovel: { nome: "Chalet de Luxo em Zermatt", preco: 12000000, imagem: "https://images.unsplash.com/photo-1577138565420-9780b78b0ee1?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }, veiculo: { nome: "Mercedes G-Class", preco: 2200000, imagem: "https://images.unsplash.com/photo-1669428800842-5f1d3645cef2?w=800" }, descontoPercentual: 5 },
    { id: 7, titulo: "Manhattan Heights", estilo: "urbano", imovel: { nome: "Penthouse Central Park", preco: 25000000, imagem: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800" }, veiculo: { nome: "Lamborghini Urus", preco: 4200000, imagem: "https://images.unsplash.com/photo-1619097763751-2881df85ed25?w=800" }, descontoPercentual: 5 },
    { id: 8, titulo: "Santorini Breeze", estilo: "maritimo", imovel: { nome: "Villa Branca em Oia", preco: 4200000, imagem: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800" }, veiculo: { nome: "Porsche 718 Spyder", preco: 700000, imagem: "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?w=800" }, descontoPercentual: 7 },
    { id: 9, titulo: "Eco-Tech Mansion", estilo: "moderno", imovel: { nome: "Residência Sustentável Austin", preco: 5800000, imagem: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800" }, veiculo: { nome: "RAM 1500 TRX", preco: 450000, imagem: "https://images.unsplash.com/photo-1678492861610-0bd650a846fe?w=800" }, descontoPercentual: 5 },
    { id: 10, titulo: "Monaco Grandeur", estilo: "luxuoso", imovel: { nome: "Palácio Vista Circuito", preco: 45000000, imagem: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" }, veiculo: { nome: "Ferrari SF90", preco: 5000000, imagem: "https://images.unsplash.com/photo-1757102563392-6277ee4b2dca?w=800" }, descontoPercentual: 3 }
];

// ==========================================
// 2. ESTADO GLOBAL
// ==========================================
let selecaoCarros = {};
combosExclusivos.forEach(c => selecaoCarros[c.id] = true);
let carrinho = JSON.parse(localStorage.getItem('carrinho_atual')) || [];
let filtroAtual = "todos";

// ==========================================
// 3. FUNÇÕES DE ACESSO
// ==========================================
function verificarAcesso() {
    const estaLogado = sessionStorage.getItem('logado');
    const userStored = localStorage.getItem('usuario_vv');
    const btnLogin = document.querySelector('.btn-login');

    if (estaLogado && userStored && btnLogin) {
        const user = JSON.parse(userStored);
        btnLogin.innerHTML = `Olá, ${user.nome.split(' ')[0]} <span style="font-size:10px; color:#ff4d4d"> (Sair)</span>`;
        btnLogin.href = "javascript:void(0)";
        btnLogin.onclick = logout;

        const formCadastro = document.getElementById('registro-form');
        if (formCadastro) {
            formCadastro.innerHTML = `
                <div class="vip-box" style="text-align: center; padding: 40px; border: 1px solid #c5a059; background: #222; border-radius: 4px;">
                    <h3 class="vip-title" style="color: #fff; margin-bottom: 10px;">Membro VIP Ativo</h3>
                    <p style="color: #ccc;">Bem-vindo, <strong>${user.nome}</strong>.</p>
                </div>`;
        }
    }
}

function logout() {
    if (confirm("Deseja encerrar sua sessão VIP?")) {
        sessionStorage.removeItem('logado');
        window.location.reload();
    }
}

// ==========================================
// 4. VITRINE (OTIMIZADA)
// ==========================================
function carregarCombos(estilo = "todos") {
    filtroAtual = estilo;
    const container = document.getElementById('combo-container');
    if (!container) return;

    container.innerHTML = "";
    const filtrados = estilo === "todos" ? combosExclusivos : combosExclusivos.filter(c => c.estilo === estilo);

    filtrados.forEach(combo => {
        const temCarro = selecaoCarros[combo.id];
        const subtotal = combo.imovel.preco + (temCarro ? combo.veiculo.preco : 0);
        const final = subtotal - (temCarro ? (subtotal * combo.descontoPercentual / 100) : 0);

        const card = document.createElement('article');
        card.className = "combo-card";
        card.innerHTML = `
            <div class="card-images">
                <img src="${combo.imovel.imagem}" class="img-imovel">
                <img src="${combo.veiculo.imagem}" class="img-veiculo ${temCarro ? '' : 'desativada'}">
            </div>
            <div class="card-info">
                <span class="badge-estilo">${combo.estilo.toUpperCase()}</span>
                <h3>${combo.titulo}</h3>
                <div class="toggle-container">
                    <label>Incluir ${combo.veiculo.nome}</label>
                    <input type="checkbox" ${temCarro ? 'checked' : ''} onchange="toggleCarro(${combo.id})">
                </div>
                <p class="new-price">R$ ${final.toLocaleString('pt-BR')}</p>
                <button class="btn-interessado" onclick="adicionarAoCarrinho(${combo.id})">Adicionar à Seleção</button>
            </div>`;
        container.appendChild(card);
    });
}

function toggleCarro(id) {
    selecaoCarros[id] = !selecaoCarros[id];
    carregarCombos(filtroAtual);
}

// ==========================================
// 5. CARRINHO (SINCRONIZADO COM LOCALSTORAGE)
// ==========================================
function adicionarAoCarrinho(id) {
    if (carrinho.find(item => item.id === id)) return alert("Item já selecionado.");
    
    const combo = combosExclusivos.find(c => c.id === id);
    carrinho.push({ ...combo, incluiCarro: selecaoCarros[id] });
    
    localStorage.setItem('carrinho_atual', JSON.stringify(carrinho));
    atualizarInterfaceCarrinho();
    toggleCarrinho();
}

function atualizarInterfaceCarrinho() {
    const container = document.getElementById('cart-items');
    const totalElem = document.getElementById('cart-total');
    const countElem = document.getElementById('cart-count');
    
    if (!container || !totalElem || !countElem) return;

    let total = 0;
    container.innerHTML = "";
    
    carrinho.forEach((item, index) => {
        const sub = item.imovel.preco + (item.incluiCarro ? item.veiculo.preco : 0);
        const precoItem = sub - (item.incluiCarro ? (sub * item.descontoPercentual / 100) : 0);
        total += precoItem;
        
        container.innerHTML += `
            <div class="cart-item">
                <span>${item.titulo}</span>
                <button onclick="removerDoCarrinho(${index})">&times;</button>
            </div>`;
    });

    totalElem.innerText = `R$ ${total.toLocaleString('pt-BR')}`;
    countElem.innerText = carrinho.length;
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho_atual', JSON.stringify(carrinho));
    atualizarInterfaceCarrinho();
}

function toggleCarrinho() {
    const sidebar = document.getElementById('carrinho-sidebar');
    if (sidebar) sidebar.classList.toggle('active');
}

// ==========================================
// 6. FINALIZAR PROPOSTA (O CORAÇÃO DO REDIRECIONAMENTO)
// ==========================================
window.finalizarProposta = function() {
    if (carrinho.length === 0) {
        alert("Sua garagem está vazia.");
        return;
    }

    try {
        // Salva com nome específico para o Checkout ler
        localStorage.setItem('carrinho_final', JSON.stringify(carrinho));
        // Redireciona de forma absoluta para evitar erros de pasta
        window.location.href = "checkout.html";
    } catch (e) {
        console.error("Falha ao processar checkout", e);
        window.location.assign("checkout.html");
    }
};

// ==========================================
// 7. CONCIERGE E INIT
// ==========================================
function toggleConcierge() {
    const panel = document.getElementById('concierge-panel');
    if (panel) panel.classList.toggle('active');
}

function acaoConcierge(estilo) {
    const chat = document.getElementById('concierge-chat');
    if (chat) chat.innerHTML = `<p class="bot-msg">Preparando curadoria <strong>${estilo.toUpperCase()}</strong>...</p>`;
    setTimeout(() => {
        carregarCombos(estilo);
        document.getElementById('combos')?.scrollIntoView({ behavior: 'smooth' });
        toggleConcierge();
    }, 800);
}

document.addEventListener('DOMContentLoaded', () => {
    carregarCombos();
    verificarAcesso();
    atualizarInterfaceCarrinho();

    const form = document.getElementById('registro-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value
            };
            localStorage.setItem('usuario_vv', JSON.stringify(user));
            sessionStorage.setItem('logado', 'true');
            window.location.reload();
        });
    }
});