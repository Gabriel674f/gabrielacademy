// ============================================
// RENDERIZAR CARRINHO
// ============================================

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartItemsDiv = cartItemsContainer.parentElement;

    const cart = getCart();

    if (cart.length === 0) {
        cartItemsDiv.style.display = 'none';
        emptyCartMessage.style.display = 'block';
    } else {
        cartItemsDiv.style.display = 'block';
        emptyCartMessage.style.display = 'none';

        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-image">📚</div>
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p>Acesso vitalício</p>
                </div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.courseId})">Remover</button>
            </div>
        `).join('');
    }

    updateCartSummary();
}

// ============================================
// ATUALIZAR RESUMO DO CARRINHO
// ============================================

function updateCartSummary() {
    const cart = getCart();
    let subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    
    // Buscar desconto aplicado
    const appliedDiscount = sessionStorage.getItem('appliedDiscount');
    const discountAmount = appliedDiscount ? parseFloat(appliedDiscount) : 0;
    
    const total = Math.max(0, subtotal - discountAmount);

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('discount').textContent = `R$ ${discountAmount.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
}

// ============================================
// APLICAR CUPOM DE DESCONTO
// ============================================

function applyDiscount() {
    const codeInput = document.getElementById('discountCode');
    const code = codeInput.value.toUpperCase();

    // Cupons disponíveis
    const discountCodes = {
        'DESCONTO10': 0.10,
        'DESCONTO20': 0.20,
        'PROMO30': 0.30,
        'BLACKFRIDAY': 0.50,
        'WELCOME': 0.15
    };

    if (!code) {
        alert('Digite um código de desconto');
        return;
    }

    if (!(code in discountCodes)) {
        alert('Código de desconto inválido!');
        codeInput.value = '';
        return;
    }

    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const discountPercent = discountCodes[code];
    const discountAmount = subtotal * discountPercent;

    sessionStorage.setItem('appliedDiscount', discountAmount.toString());
    sessionStorage.setItem('discountCode', code);

    alert(`Cupom aplicado com sucesso! Desconto de ${(discountPercent * 100).toFixed(0)}% = R$ ${discountAmount.toFixed(2)}`);
    codeInput.value = '';
    codeInput.disabled = true;
    
    updateCartSummary();
}

// ============================================
// FINALIZAR COMPRA - REDIRECIONAR PARA CHECKOUT
// ============================================

function goToCheckout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    // Redirecionar para página de checkout
    window.location.href = 'checkout.html';
}

// ============================================
// FINALIZAR COMPRA (DEPRECATED)
// ============================================

function checkout() {
    goToCheckout();
}

// ============================================
// INICIALIZAR CARRINHO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('cartItemsContainer')) {
        renderCart();
    }
});
