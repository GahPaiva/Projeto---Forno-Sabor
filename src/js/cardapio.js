
const pizzas = {
  salgadas: [
    {
      nome: "Calabresa Especial",
      descricao: "Calabresa fatiada, cebola, mussarela e orégano.",
      preco: "R$ 42,90",
      imagem: "src/pizzas/calabresa.jpg",
    },
    {
      nome: "Margherita",
      descricao: "Mussarela, tomate fresco, manjericão e molho artesanal.",
      preco: "R$ 39,90",
      imagem: "src/pizzas/margherita.jpg",
    },
    {
      nome: "Pepperoni",
      descricao: "Mussarela, pepperoni e molho especial da casa.",
      preco: "R$ 46,90",
      imagem: "src/pizzas/pepperoni.jpg",
    },
    {
      nome: "Quatro Queijos",
      descricao: "Mussarela, provolone, parmesão e catupiry.",
      preco: "R$ 45,90",
      imagem: "src/pizzas/quatro-queijos.jpg",
    },
    {
      nome: "Frango com Catupiry",
      descricao: "Frango desfiado, catupiry cremoso e mussarela.",
      preco: "R$ 44,90",
      imagem: "src/pizzas/frango-catupiry.jpg",
    },
    {
      nome: "Portuguesa",
      descricao: "Presunto, ovos, cebola, ervilha, mussarela e azeitonas.",
      preco: "R$ 43,90",
      imagem: "src/pizzas/portuguesa.jpg",
    },
    {
      nome: "Bacon Supreme",
      descricao: "Bacon crocante, mussarela, cebola caramelizada e orégano.",
      preco: "R$ 47,90",
      imagem: "src/pizzas/bacon.jpg",
    },
    {
      nome: "Moda da Casa",
      descricao: "Mussarela, calabresa, bacon, tomate e toque especial da casa.",
      preco: "R$ 49,90",
      imagem: "src/pizzas/moda-da-casa.jpg",
    },
  ],

  doces: [
    {
      nome: "Chocolate com Morango",
      descricao: "Chocolate ao leite cremoso e morangos frescos.",
      preco: "R$ 42,90",
      imagem: "src/pizzas/chocolate-morango.jpg",
    },
    {
      nome: "Brigadeiro",
      descricao: "Chocolate cremoso, granulado e muito sabor.",
      preco: "R$ 39,90",
      imagem: "src/pizzas/brigadeiro.jpg",
    },
    {
      nome: "Romeu e Julieta",
      descricao: "Goiabada cremosa com queijo mussarela.",
      preco: "R$ 38,90",
      imagem: "src/pizzas/romeu-julieta.jpg",
    },
    {
      nome: "Prestígio",
      descricao: "Chocolate ao leite e coco ralado.",
      preco: "R$ 40,90",
      imagem: "src/pizzas/prestigio.webp",
    },
    {
      nome: "Banana com Canela",
      descricao: "Banana fatiada, açúcar, canela e leite condensado.",
      preco: "R$ 36,90",
      imagem: "src/pizzas/banana-canela.jpg",
    },
    {
      nome: "Ouro Branco",
      descricao: "Chocolate branco, bombom Ouro Branco e creme especial.",
      preco: "R$ 44,90",
      imagem: "src/pizzas/ouro-branco.jpg",
    },
  ],

  combos: [
    {
      nome: "Combo Individual",
      descricao: "1 pizza pequena e 1 refrigerante lata.",
      preco: "R$ 39,90",
      imagem: "src/pizzas/combo-individual.png",
    },
    {
      nome: "Combo Duplo",
      descricao: "2 pizzas médias e 1 refrigerante de 1L.",
      preco: "R$ 89,90",
      imagem: "src/pizzas/combo-duplo.jpg",
    },
    {
      nome: "Combo Família",
      descricao: "2 pizzas grandes, refrigerante de 2L e sobremesa.",
      preco: "R$ 119,90",
      imagem: "src/pizzas/combo-familia.png",
    },
  ],

  bebidas: [
    {
      nome: "Coca-Cola 2L",
      descricao: "Refrigerante Coca-Cola 2 litros.",
      preco: "R$ 12,00",
      imagem: "src/img/cocacola.jpeg",
    },
    {
      nome: "Guaraná Antarctica 2L",
      descricao: "Refrigerante Guaraná Antarctica 2 litros.",
      preco: "R$ 10,00",
      imagem: "src/img/guarana.webp",
    },
    {
      nome: "Fanta Laranja 2L",
      descricao: "Refrigerante sabor laranja 2 litros.",
      preco: "R$ 10,00",
      imagem: "src/img/fantalaranja.jpg",
    },
    {
      nome: "Água Mineral",
      descricao: "Água mineral sem gás 500ml.",
      preco: "R$ 4,00",
      imagem: "src/img/agua.webp",
    },
  ],
};

// ELEMENTOS DO CARDÁPIO

const grid = document.getElementById("pizza-grid");
const botoes = document.querySelectorAll(".tab-button");

// ELEMENTOS DO CARRINHO

const abrirCarrinho = document.getElementById("abrir-carrinho");
const fecharCarrinho = document.getElementById("fechar-carrinho");
const painelCarrinho = document.getElementById("cart-panel");
const overlay = document.getElementById("cart-overlay");
const itensCarrinho = document.getElementById("cart-items");
const contadorCarrinho = document.getElementById("cart-count");
const totalCarrinho = document.getElementById("cart-total");
const finalizarPedido = document.getElementById("finalizar-pedido");

// ESTADOS

let carrinho = [];
let produtoSelecionado = null;
let proximoId = 1;

// OPÇÕES DE PERSONALIZAÇÃO DAS PIZZAS

const opcoesSalgadas = {
  bordas: [
    { nome: "Tradicional", preco: 0 },
    { nome: "Catupiry", preco: 8 },
    { nome: "Cheddar", preco: 8 },
  ],

  massas: ["Fina", "Tradicional", "Grossa"],

  adicionais: [
    { nome: "Queijo extra", preco: 5 },
    { nome: "Bacon extra", preco: 6 },
    { nome: "Calabresa extra", preco: 6 },
    { nome: "Catupiry extra", preco: 5 },
    { nome: "Milho", preco: 3 },
    { nome: "Azeitona", preco: 3 },
  ],
};

const opcoesDoces = {
  bordas: [
    { nome: "Tradicional", preco: 0 },
    { nome: "Chocolate", preco: 8 },
    { nome: "Doce de leite", preco: 8 },
  ],

  massas: ["Fina", "Tradicional", "Grossa"],

  adicionais: [
    { nome: "Chocolate extra", preco: 5 },
    { nome: "Morango extra", preco: 6 },
    { nome: "Leite condensado", preco: 4 },
    { nome: "Coco ralado", preco: 3 },
  ],
};

// FORMATAR PREÇOS

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// CONVERTER PREÇO PARA NÚMERO

function converterPreco(preco) {
  if (typeof preco === "number") return preco;

  return Number(
    preco.replace("R$", "").trim().replace(/\./g, "").replace(",", ".")
  );
}

// ESCAPAR HTML

function escaparHTML(texto) {
  return String(texto).replace(
    /[&<>"']/g,
    (caractere) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[caractere]
  );
}

// MOSTRAR PRODUTOS

function mostrarPizzas() {
  grid.innerHTML = "";

  const categorias = [
    { chave: "combos", titulo: "Combos" },
    { chave: "salgadas", titulo: "Pizzas Salgadas" },
    { chave: "doces", titulo: "Pizzas Doces" },
    { chave: "bebidas", titulo: "Bebidas" },
  ];

  categorias.forEach((categoria) => {
    const secao = document.createElement("section");
    secao.classList.add("categoria-cardapio");
    secao.id = categoria.chave;

    secao.innerHTML = `
      <h2>${categoria.titulo}</h2>
      <div class="pizza-grid-interno"></div>
    `;

    const lista = secao.querySelector(".pizza-grid-interno");

    pizzas[categoria.chave].forEach((pizza, index) => {
      const card = document.createElement("article");
      card.classList.add("pizza-card");

      const preco = converterPreco(pizza.preco);

      card.innerHTML = `
        <img src="${pizza.imagem}" alt="${escaparHTML(pizza.nome)}">

        <div class="pizza-info">
          <h3>${escaparHTML(pizza.nome)}</h3>
          <p>${escaparHTML(pizza.descricao)}</p>

          <div class="pizza-bottom">
            <strong>${formatarPreco(preco)}</strong>
            <span>FORNO & SABOR</span>
          </div>

          <button class="add-cart"
            data-category="${categoria.chave}"
            data-index="${index}">
            Adicionar ao carrinho
          </button>
        </div>
      `;

      lista.appendChild(card);
    });

    grid.appendChild(secao);
  });
}

// TROCAR CATEGORIAS

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoes.forEach((item) => item.classList.remove("active"));

    botao.classList.add("active");

    const categoria = botao.dataset.category;
    const secao = document.getElementById(categoria);

    if (secao) {
      secao.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// CRIAR JANELA DE PERSONALIZAÇÃO

const modal = document.createElement("div");

modal.id = "custom-modal-overlay";
modal.className = "custom-modal-overlay";

modal.innerHTML = `
  <div class="custom-modal" role="dialog" aria-modal="true">
    <h2 id="custom-modal-title">Personalize sua pizza</h2>
    <p id="custom-product-name"></p>

    <div id="custom-options"></div>

    <div class="custom-modal-total">
      <span>Total</span>
      <strong id="custom-total">R$ 0,00</strong>
    </div>

    <div class="custom-modal-actions">
      <button type="button" class="custom-cancel" id="custom-cancel">
        Cancelar
      </button>

      <button type="button" class="custom-confirm" id="custom-confirm">
        Adicionar ao carrinho
      </button>
    </div>
  </div>
`;

document.body.appendChild(modal);

const tituloModal = document.getElementById("custom-modal-title");
const nomeProdutoModal = document.getElementById("custom-product-name");
const opcoesModal = document.getElementById("custom-options");
const totalModal = document.getElementById("custom-total");
const cancelarModal = document.getElementById("custom-cancel");
const confirmarModal = document.getElementById("custom-confirm");

// ABRIR PERSONALIZAÇÃO DE PIZZA

function abrirPersonalizacao(produto, categoria) {
  produtoSelecionado = {
    nome: produto.nome,
    preco: converterPreco(produto.preco),
    categoria: categoria,
    tipo: "pizza",
  };

  const opcoes = categoria === "salgadas" ? opcoesSalgadas : opcoesDoces;

  tituloModal.textContent = "Personalize sua pizza";
  nomeProdutoModal.textContent = produto.nome;

  let html = `
    <div class="custom-group">
      <h3>Escolha a borda</h3>
  `;

  opcoes.bordas.forEach((borda, index) => {
    html += `
      <label class="custom-option">
        <span>
          <input type="radio"
            name="borda"
            value="${index}"
            ${index === 0 ? "checked" : ""}>
          ${borda.nome}
        </span>
        <span>${borda.preco === 0 ? "Grátis" : `+ ${formatarPreco(borda.preco)}`}</span>
      </label>
    `;
  });

  html += `
    </div>

    <div class="custom-group">
      <h3>Escolha a massa</h3>
  `;

  opcoes.massas.forEach((massa, index) => {
    html += `
      <label class="custom-option">
        <span>
          <input type="radio"
            name="massa"
            value="${massa}"
            ${index === 1 ? "checked" : ""}>
          ${massa}
        </span>
        <span>Grátis</span>
      </label>
    `;
  });

  html += `
    </div>

    <div class="custom-group">
      <h3>Adicionais</h3>
  `;

  opcoes.adicionais.forEach((adicional, index) => {
    html += `
      <label class="custom-option">
        <span>
          <input type="checkbox"
            class="adicional"
            value="${index}">
          ${adicional.nome}
        </span>
        <span>+ ${formatarPreco(adicional.preco)}</span>
      </label>
    `;
  });

  html += `</div>`;

  opcoesModal.innerHTML = html;

  atualizarTotalModal();
  modal.classList.add("active");
}

// ABRIR PERSONALIZAÇÃO DE COMBO

function abrirPersonalizacaoCombo(produto) {
  produtoSelecionado = {
    nome: produto.nome,
    preco: converterPreco(produto.preco),
    categoria: "combos",
    tipo: "combo",
  };

  tituloModal.textContent = "Personalize seu combo";
  nomeProdutoModal.textContent = produto.nome;

  let quantidadePizzas = 1;
  let tamanhoBebida = "Lata";
  let temSobremesa = false;

  if (produto.nome === "Combo Duplo") {
    quantidadePizzas = 2;
    tamanhoBebida = "1L";
  }

  if (produto.nome === "Combo Família") {
    quantidadePizzas = 2;
    tamanhoBebida = "2L";
    temSobremesa = true;
  }

  const bebidasDisponiveis = pizzas.bebidas.slice(0, 3);

  let html = `
    <div class="custom-group">
      <h3>Escolha sua pizza</h3>
  `;

  for (let i = 0; i < quantidadePizzas; i++) {
    html += `
      <label class="custom-option">
        <span>Pizza ${i + 1}</span>

        <select class="combo-pizza" data-index="${i}">
          ${pizzas.salgadas.map((pizza, index) => `
            <option value="${index}">
              ${escaparHTML(pizza.nome)}
            </option>
          `).join("")}
        </select>
      </label>
    `;
  }

  html += `
    </div>

    <div class="custom-group">
      <h3>Escolha o refrigerante (${tamanhoBebida})</h3>

      <label class="custom-option">
        <select id="combo-bebida">
          ${bebidasDisponiveis.map((bebida, index) => {
            const nome = bebida.nome.replace(/\s*2L$/i, "");

            return `
              <option value="${index}">
                ${escaparHTML(nome)} - ${tamanhoBebida}
              </option>
            `;
          }).join("")}
        </select>
      </label>
    </div>
  `;

  if (temSobremesa) {
    html += `
      <div class="custom-group">
        <h3>Escolha a sobremesa</h3>

        <label class="custom-option">
          <select id="combo-sobremesa">
            ${pizzas.doces.map((doce, index) => `
              <option value="${index}">
                ${escaparHTML(doce.nome)}
              </option>
            `).join("")}
          </select>
        </label>
      </div>
    `;
  }

  opcoesModal.innerHTML = html;

  atualizarTotalModal();
  modal.classList.add("active");
}

// OBTER PERSONALIZAÇÃO

function obterPersonalizacao() {

  // COMBOS

  if (produtoSelecionado.tipo === "combo") {
    const saboresEscolhidos = Array.from(
      modal.querySelectorAll(".combo-pizza")
    ).map((select) => {
      return pizzas.salgadas[Number(select.value)].nome;
    });

    const bebidaIndex = Number(
      document.getElementById("combo-bebida").value
    );

    const bebidaNome = pizzas.bebidas[bebidaIndex].nome;

    const tamanhoBebida =
      produtoSelecionado.nome === "Combo Individual" ? "Lata" :
      produtoSelecionado.nome === "Combo Duplo" ? "1L" : "2L";

    let sobremesa = null;

    const campoSobremesa = document.getElementById("combo-sobremesa");

    if (campoSobremesa) {
      sobremesa = pizzas.doces[
        Number(campoSobremesa.value)
      ].nome;
    }

    return {
      tipo: "combo",
      pizzas: saboresEscolhidos,
      bebida: bebidaNome.replace(/\s*2L$/i, "") + " - " + tamanhoBebida,
      sobremesa: sobremesa,
      valorTotal: produtoSelecionado.preco,
    };
  }

  // PIZZAS

  const opcoes =
    produtoSelecionado.categoria === "salgadas"
      ? opcoesSalgadas
      : opcoesDoces;

  const bordaSelecionada = Number(
    modal.querySelector('input[name="borda"]:checked').value
  );

  const massaSelecionada = modal.querySelector(
    'input[name="massa"]:checked'
  ).value;

  const borda = opcoes.bordas[bordaSelecionada];

  const adicionaisSelecionados = Array.from(
    modal.querySelectorAll(".adicional:checked")
  ).map((input) => opcoes.adicionais[Number(input.value)]);

  const valorAdicionais = adicionaisSelecionados.reduce(
    (total, adicional) => total + adicional.preco,
    0
  );

  const valorTotal =
    produtoSelecionado.preco + borda.preco + valorAdicionais;

  return {
    tipo: "pizza",
    borda: borda.nome,
    massa: massaSelecionada,
    adicionais: adicionaisSelecionados.map((item) => item.nome),
    valorTotal: valorTotal,
  };
}

// ATUALIZAR PREÇO NA JANELA

function atualizarTotalModal() {
  if (!produtoSelecionado) return;

  const personalizacao = obterPersonalizacao();

  totalModal.textContent = formatarPreco(personalizacao.valorTotal);
}

// ATUALIZAR AO MARCAR OPÇÕES

opcoesModal.addEventListener("change", atualizarTotalModal);

// FECHAR PERSONALIZAÇÃO

function fecharPersonalizacao() {
  modal.classList.remove("active");
  produtoSelecionado = null;
}

cancelarModal.addEventListener("click", fecharPersonalizacao);

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    fecharPersonalizacao();
  }
});

// CONFIRMAR PERSONALIZAÇÃO

confirmarModal.addEventListener("click", () => {
  if (!produtoSelecionado) return;

  const personalizacao = obterPersonalizacao();

  carrinho.push({
    id: proximoId++,
    nome: produtoSelecionado.nome,
    preco: personalizacao.valorTotal,
    quantidade: 1,
    personalizacao: personalizacao,
  });

  fecharPersonalizacao();
  atualizarCarrinho();
});

// ADICIONAR PRODUTOS AO CARRINHO

grid.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".add-cart");

  if (!botao) return;

  const categoria = botao.dataset.category;
  const index = Number(botao.dataset.index);
  const produto = pizzas[categoria][index];

  if (categoria === "salgadas" || categoria === "doces") {
    abrirPersonalizacao(produto, categoria);
    return;
  }

  if (categoria === "combos") {
    abrirPersonalizacaoCombo(produto);
    return;
  }

  // BEBIDAS ADICIONADAS DIRETAMENTE

  carrinho.push({
    id: proximoId++,
    nome: produto.nome,
    preco: converterPreco(produto.preco),
    quantidade: 1,
    personalizacao: null,
  });

  atualizarCarrinho();

  botao.textContent = "Adicionado! ✓";

  setTimeout(() => {
    botao.textContent = "Adicionar ao carrinho";
  }, 1000);
});

// ATUALIZAR CARRINHO

function atualizarCarrinho() {
  itensCarrinho.innerHTML = "";

  let quantidadeTotal = 0;
  let valorTotal = 0;

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = `
      <p class="cart-empty">Seu carrinho está vazio.</p>
    `;
  }

  carrinho.forEach((item) => {
    quantidadeTotal += item.quantidade;
    valorTotal += item.preco * item.quantidade;

    let detalhes = "";

    if (item.personalizacao?.tipo === "combo") {
      detalhes = `
        <div class="cart-customization">
          ${item.personalizacao.pizzas.map((sabor, index) => `
            <p>Pizza ${index + 1}: ${escaparHTML(sabor)}</p>
          `).join("")}

          <p>Refrigerante: ${escaparHTML(item.personalizacao.bebida)}</p>

          ${item.personalizacao.sobremesa
            ? `<p>Sobremesa: ${escaparHTML(item.personalizacao.sobremesa)}</p>`
            : ""}
        </div>
      `;
    } else if (item.personalizacao?.tipo === "pizza") {
      detalhes = `
        <div class="cart-customization">
          <p>Borda: ${escaparHTML(item.personalizacao.borda)}</p>
          <p>Massa: ${escaparHTML(item.personalizacao.massa)}</p>

          <p>Adicionais: ${
            item.personalizacao.adicionais.length
              ? item.personalizacao.adicionais.map(escaparHTML).join(", ")
              : "Nenhum"
          }</p>
        </div>
      `;
    }

    const elemento = document.createElement("div");
    elemento.classList.add("cart-item");

    elemento.innerHTML = `
      <div>
        <h3>${escaparHTML(item.nome)}</h3>

        ${detalhes}

        <p>${formatarPreco(item.preco * item.quantidade)}</p>

        <div class="cart-controls">
          <button data-action="diminuir" data-id="${item.id}">−</button>

          <span>${item.quantidade}</span>

          <button data-action="aumentar" data-id="${item.id}">+</button>

          <button class="remove-item"
            data-action="remover"
            data-id="${item.id}">
            Remover
          </button>
        </div>
      </div>
    `;

    itensCarrinho.appendChild(elemento);
  });

  contadorCarrinho.textContent = quantidadeTotal;
  totalCarrinho.textContent = formatarPreco(valorTotal);

  finalizarPedido.disabled = carrinho.length === 0;
}

// AUMENTAR, DIMINUIR E REMOVER

itensCarrinho.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");

  if (!botao) return;

  const id = Number(botao.dataset.id);
  const acao = botao.dataset.action;

  const item = carrinho.find((produto) => produto.id === id);

  if (!item) return;

  if (acao === "aumentar") {
    item.quantidade++;
  }

  if (acao === "diminuir") {
    item.quantidade--;

    if (item.quantidade <= 0) {
      carrinho = carrinho.filter((produto) => produto.id !== id);
    }
  }

  if (acao === "remover") {
    carrinho = carrinho.filter((produto) => produto.id !== id);
  }

  atualizarCarrinho();
});

// ABRIR E FECHAR CARRINHO

function abrirPainel() {
  painelCarrinho.classList.add("active");
  overlay.classList.add("active");
}

function fecharPainel() {
  painelCarrinho.classList.remove("active");
  overlay.classList.remove("active");
}

abrirCarrinho.addEventListener("click", abrirPainel);
fecharCarrinho.addEventListener("click", fecharPainel);
overlay.addEventListener("click", fecharPainel);

// FINALIZAR PELO WHATSAPP

finalizarPedido.addEventListener("click", () => {
  if (carrinho.length === 0) return;

  // SUBSTITUA PELO NÚMERO DA PIZZARIA
  const numeroWhatsApp = "5511999999999";

  let mensagem = "Olá! Gostaria de fazer este pedido:\n\n";

  carrinho.forEach((item) => {
    mensagem += `${item.quantidade}x ${item.nome}\n`;
    mensagem += `Valor: ${formatarPreco(item.preco * item.quantidade)}\n`;

    if (item.personalizacao?.tipo === "combo") {
      item.personalizacao.pizzas.forEach((sabor, index) => {
        mensagem += `Pizza ${index + 1}: ${sabor}\n`;
      });

      mensagem += `Refrigerante: ${item.personalizacao.bebida}\n`;

      if (item.personalizacao.sobremesa) {
        mensagem += `Sobremesa: ${item.personalizacao.sobremesa}\n`;
      }

    } else if (item.personalizacao?.tipo === "pizza") {
      mensagem += `Borda: ${item.personalizacao.borda}\n`;
      mensagem += `Massa: ${item.personalizacao.massa}\n`;

      mensagem += `Adicionais: ${
        item.personalizacao.adicionais.length
          ? item.personalizacao.adicionais.join(", ")
          : "Nenhum"
      }\n`;
    }

    mensagem += "\n";
  });

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  mensagem += `Total do pedido: ${formatarPreco(total)}`;

  const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
});

// INICIAR CARDÁPIO

mostrarPizzas();
atualizarCarrinho();
