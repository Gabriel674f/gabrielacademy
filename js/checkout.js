// ============================================
// CONFIGURAR MERCADO PAGO
// ============================================

// IMPORTANTE: Substitua pela sua Public Key do MercadoPago
const MP_PUBLIC_KEY = 'SEU_PUBLIC_KEY_AQUI'; // Copie de: https://www.mercadopago.com.br/settings/account/credentials

// ============================================
// CONFIGURAR PIX
// ============================================

const PIX_KEY = 'bielzindo033@gmail.com'; // Sua chave PIX (email)

if (MP_PUBLIC_KEY === 'SEU_PUBLIC_KEY_AQUI') {
    console.warn('⚠️  Configure sua Public Key do MercadoPago em checkout.js');
}

// ============================================
// RENDERIZAR RESUMO DO PEDIDO
// ============================================

function renderCheckoutSummary() {
    const cart = getCart();
    const orderItemsDiv = document.getElementById('orderItems');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (!orderItemsDiv || cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        html += `
            <div class="checkout-item">
                <span>${item.title}</span>
                <span>R$ ${item.price.toFixed(2)}</span>
            </div>
        `;
        total += item.price;
    });

    orderItemsDiv.innerHTML = html;
    checkoutTotal.textContent = `R$ ${total.toFixed(2)}`;
    
    // Armazenar total para usar depois
    sessionStorage.setItem('checkoutTotal', total.toFixed(2));
}

// ============================================
// CONFIGURAR MÉTODO DE PAGAMENTO
// ============================================

function setupPaymentMethods() {
    const pixOption = document.querySelector('input[value="pix"]');
    const creditCardOption = document.querySelector('input[value="creditcard"]');
    const pixInfo = document.getElementById('pixInfo');
    const creditCardInfo = document.getElementById('creditCardInfo');

    if (pixOption) {
        pixOption.addEventListener('change', () => {
            pixInfo.style.display = 'block';
            creditCardInfo.style.display = 'none';
        });
    }

    if (creditCardOption) {
        creditCardOption.addEventListener('change', () => {
            pixInfo.style.display = 'none';
            creditCardInfo.style.display = 'block';
        });
    }
}

// ============================================
// FORMATAR INPUTS
// ============================================

function setupInputFormatting() {
    // Formatar CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            }
            e.target.value = value;
        });
    }

    // Formatar Telefone
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{2})(\d)/, '($1) $2');
                value = value.replace(/(\d{4})(\d)/, '$1-$2');
            }
            e.target.value = value;
        });
    }

    // Formatar Número do Cartão
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value;
        });
    }

    // Formatar Data do Cartão
    const cardDate = document.getElementById('cardDate');
    if (cardDate) {
        cardDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // Apenas números no CVV
    const cardCvv = document.getElementById('cardCvv');
    if (cardCvv) {
        cardCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// ============================================
// PROCESSAR PAGAMENTO COM MERCADO PAGO
// ============================================

function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        const formData = new FormData(form);
        const total = parseFloat(sessionStorage.getItem('checkoutTotal'));
        const cart = getCart();

        // Validação básica
        if (!formData.get('fullName') || !formData.get('email') || !formData.get('cpf')) {
            alert('Por favor, preencha todos os campos obrigatórios');
            return;
        }

        // Desabilitar botão
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processando...';

        try {
            if (paymentMethod === 'pix') {
                // Criar preferência de pagamento para PIX
                await processPixPayment(formData, total, cart);
            } else {
                // Processar cartão de crédito
                await processCreditCardPayment(formData, total, cart);
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao processar pagamento. Tente novamente.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Processar Pagamento';
        }
    });
}

// ============================================
// PROCESSAR PIX
// ============================================

async function processPixPayment(formData, total, cart) {
    // Nota: This é um exemplo. Em produção, você faria uma chamada ao seu backend
    // que criaria a preferência de pagamento no MercadoPago
    
    const paymentData = {
        transaction_amount: total,
        description: `Compra de ${cart.length} curso(s)`,
        payment_method_id: 'pix',
        payer: {
            email: formData.get('email'),
            first_name: formData.get('fullName').split(' ')[0],
            last_name: formData.get('fullName').split(' ').slice(1).join(' '),
            identification: {
                type: 'CPF',
                number: formData.get('cpf').replace(/\D/g, '')
            }
        }
    };

    // Em desenvolvimento, simular o pagamento
    const orderId = 'ORD-' + Date.now();
    
    // Armazenar pedido
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push({
        id: orderId,
        courses: cart.map(c => c.title),
        total: total,
        method: 'PIX',
        customer: formData.get('fullName'),
        email: formData.get('email'),
        date: new Date().toLocaleString('pt-BR'),
        status: 'pending',
        pixKey: PIX_KEY
    });
    localStorage.setItem('orders', JSON.stringify(orders));

    // Limpar carrinho
    localStorage.removeItem('cart');

    // Mostrar informações do PIX
    const pixMessage = `
✅ PAGAMENTO COM PIX - INSTRUÇÕES

ID DO PEDIDO: ${orderId}
VALOR: R$ ${total.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 COMO PAGAR:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1️⃣  Abra seu banco ou app de pagamento
2️⃣  Procure por "PIX"
3️⃣  Escolha "Transferência PIX" ou "Enviar Dinheiro"
4️⃣  Cole essa chave PIX ou copie:

🔑 CHAVE PIX:
${PIX_KEY}

5️⃣  Digite o valor: R$ ${total.toFixed(2)}
6️⃣  Confirme a transferência

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⏱️  PRAZO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Praticamente INSTANTÂNEO (até 30 segundos)

Após o pagamento ser confirmado:
✓ Você receberá email de confirmação
✓ Seus cursos serão desbloqueados

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 DÚVIDAS?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Você receberá um email em: ${formData.get('email')}

Seu pedido: ${orderId}

    `;

    alert(pixMessage);

    // Envio automático por email (function serverless)
    try {
        await fetch('/.netlify/functions/sendEmail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, email: formData.get('email'), customer: formData.get('fullName'), courses: cart.map(c=>c.title), total })
        });
    } catch (e) {
        console.warn('Erro ao chamar função de envio de email:', e);
    }

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 5000);
}

// ============================================
// PROCESSAR CARTÃO DE CRÉDITO
// ============================================

async function processCreditCardPayment(formData, total, cart) {
    // Validar dados do cartão
    const cardNumber = formData.get('cardNumber').replace(/\s/g, '');
    const cardCvv = formData.get('cardCvv');
    const cardDate = formData.get('cardDate');

    if (cardNumber.length !== 16) {
        alert('Número do cartão inválido');
        return;
    }

    if (cardCvv.length !== 3) {
        alert('CVV inválido');
        return;
    }

    if (cardDate.split('/')[0].length !== 2 || cardDate.split('/')[1].length !== 2) {
        alert('Data de vencimento inválida');
        return;
    }

    const [month, year] = cardDate.split('/');

    const paymentData = {
        amount: total * 100, // Em centavos
        currency_id: 'BRL',
        credit_card: {
            card_number: cardNumber,
            first_six_digits: cardNumber.substring(0, 6),
            last_four_digits: cardNumber.substring(-4),
            cardholder: {
                name: formData.get('cardName'),
                identification: {
                    type: 'CPF',
                    number: formData.get('cpf').replace(/\D/g, '')
                }
            },
            expiration_month: parseInt(month),
            expiration_year: 2000 + parseInt(year),
            security_code: cardCvv
        },
        payer: {
            email: formData.get('email'),
            phone: {
                area_code: formData.get('phone').substring(1, 3),
                number: formData.get('phone').replace(/\D/g, '').substring(2)
            }
        },
        description: `Compra de ${cart.length} curso(s)`,
        capture: true,
        installments: 1
    };

    // Em desenvolvimento, simular o pagamento
    const orderId = 'ORD-' + Date.now();
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push({
        id: orderId,
        courses: cart.map(c => c.title),
        total: total,
        method: 'CARTÃO',
        customer: formData.get('fullName'),
        email: formData.get('email'),
        date: new Date().toLocaleString('pt-BR'),
        status: 'approved'
    });
    localStorage.setItem('orders', JSON.stringify(orders));

    localStorage.removeItem('cart');

    alert(`
✅ PAGAMENTO APROVADO!

ID do Pedido: ${orderId}
Total: R$ ${total.toFixed(2)}

Os cursos foram liberados para sua conta!
Você receberá um email em: ${formData.get('email')}
    `);

    // Envio automático por email (function serverless)
    try {
        await fetch('/.netlify/functions/sendEmail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, email: formData.get('email'), customer: formData.get('fullName'), courses: cart.map(c=>c.title), total })
        });
    } catch (e) {
        console.warn('Erro ao chamar função de envio de email:', e);
    }

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3000);
}

// ============================================
// INICIALIZAR PÁGINA
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    renderCheckoutSummary();
    setupPaymentMethods();
    setupInputFormatting();
    setupCheckoutForm();
    updateCartCount();
});
