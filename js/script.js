// BYTEFORGE — interações da Landing Page
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const cartModal = document.getElementById("cartModal");
  const openCart = document.getElementById("openCart");
  const closeCart = document.getElementById("closeCart");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const toast = document.getElementById("toast");
  const cart = [];

  const money = value => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // Menu mobile acessível: estado e atributos ARIA acompanham a abertura.
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Filtros de categoria dos produtos.
  document.querySelectorAll(".filter-chip").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelector(".filter-chip.active")?.classList.remove("active");
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".product-card").forEach(card => {
        card.hidden = filter !== "todos" && card.dataset.category !== filter;
      });
    });
  });

  // Carrinho demonstrativo com soma, quantidade e remoção de itens.
  function renderCart() {
    cartItems.innerHTML = "";
    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio. Adicione um produto para começar!</p>';
    } else {
      cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";
        const info = document.createElement("div");
        const name = document.createElement("strong");
        const price = document.createElement("small");
        name.textContent = item.name;
        price.textContent = money(item.price);
        info.append(name, price);
        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.type = "button";
        remove.textContent = "Remover";
        remove.setAttribute("aria-label", `Remover ${item.name}`);
        remove.addEventListener("click", () => { cart.splice(index, 1); renderCart(); });
        row.append(info, remove);
        cartItems.append(row);
      });
    }
    cartCount.textContent = cart.length;
    cartTotal.textContent = money(cart.reduce((sum, item) => sum + item.price, 0));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
      cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
      renderCart();
      showToast("Produto adicionado ao carrinho!");
    });
  });

  function openCartModal() {
    cartModal.classList.add("open");
    cartModal.setAttribute("aria-hidden", "false");
    closeCart.focus();
    document.body.style.overflow = "hidden";
  }
  function closeCartModal() {
    cartModal.classList.remove("open");
    cartModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openCart.focus();
  }
  openCart.addEventListener("click", openCartModal);
  closeCart.addEventListener("click", closeCartModal);
  cartModal.addEventListener("click", event => { if (event.target === cartModal) closeCartModal(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && cartModal.classList.contains("open")) closeCartModal();
  });
  document.getElementById("checkoutButton").addEventListener("click", () => {
    showToast(cart.length ? "Checkout demonstrativo — integre um meio de pagamento." : "Adicione produtos antes de continuar.");
  });

  // Formulário de demonstração: valida os campos, mas não envia dados a um servidor.
  document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    document.getElementById("formFeedback").textContent = "Mensagem validada! Para receber envios, conecte este formulário a um backend.";
    form.reset();
  });

  renderCart();
});
