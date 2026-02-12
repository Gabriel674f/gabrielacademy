# 📚 Gabriel Academy - Plataforma de Vendas de Cursos Online

## 🎯 Descrição

**Gabriel Academy** é uma plataforma completa e moderna para vender cursos online. Com design responsivo, carrinho de compras inteligente e integração com pagamentos, você pode começar a vender cursos em minutos!

---

## ✨ Principais Funcionalidades

✅ **Homepage Moderna** - Hero section com call-to-action  
✅ **Catálogo de Cursos** - Grid responsivo com 8 cursos de exemplo  
✅ **Filtros Inteligentes** - Por categoria, preço e busca por nome  
✅ **Detalhe do Curso** - Descrição completa, ementa, avaliações  
✅ **Carrinho de Compras** - Adicionar/remover cursos com LocalStorage  
✅ **Cupons de Desconto** - Desconto automático com códigos  
✅ **Checkout Completo** - Formulário com validação  
✅ **Integração MercadoPago** - Suporte para PIX e cartão de crédito  
✅ **Design Responsivo** - Funciona em desktop, tablet e mobile  
✅ **100% Frontend** - Sem servidor necessário para começar  

---

## 🚀 Como Usar

### 1. Abrir o Site Localmente

**Opção A: Com Live Server (Recomendado)**
- Abra a pasta no VS Code
- Clique com botão direito em `index.html`
- Selecione "Open with Live Server"

**Opção B: Direto no Navegador**
- Abra a pasta no explorador do Windows
- Dê duplo clique em `index.html`

### 2. Testar as Funcionalidades

1. **Na página inicial:**
   - Veja os 3 cursos em destaque
   - Explore os benefícios

2. **Na página de cursos:**
   - Use os filtros para buscar
   - Clique em um curso para ver detalhes

3. **No detalhe do curso:**
   - Clique "Adicionar ao Carrinho"

4. **No carrinho:**
   - Veja seus cursos
   - Remova se quiser
   - Aplique cupom (ex: `DESCONTO20`)
   - Clique "Finalizar Compra"

5. **No checkout:**
   - Preencha dados pessoais
   - Escolha método de pagamento (PIX ou Cartão)
   - Conclua o pagamento

### 3. Cupons Disponíveis (para teste)

- `DESCONTO10` → 10% de desconto
- `DESCONTO20` → 20% de desconto
- `PROMO30` → 30% de desconto
- `BLACKFRIDAY` → 50% de desconto (maior desconto!)
- `WELCOME` → 15% de desconto

---

## 📁 Estrutura do Projeto

```
site-vendas-cursos/
├── index.html              # Página inicial
├── courses.html            # Catálogo de cursos
├── course-detail.html      # Detalhe do curso
├── cart.html               # Carrinho de compras
├── checkout.html           # Página de checkout
├── README.md               # Este arquivo
├── css/
│   └── styles.css          # Estilos e design responsivo
└── js/
    ├── main.js             # Lógica dos cursos
    ├── cart.js             # Lógica do carrinho
    └── checkout.js         # Lógica do checkout
```

---

## 🔧 Customização

### Mudar Nome do Site

Abra todos os arquivos `.html` e troque o nome do site caso queira personalizar:

```html
<!-- Procure por: -->
<h1>Gabriel Academy</h1>

<!-- E troque para: -->
<h1>Seu Nome Aqui</h1>
```

### Mudar Cores

Abra `css/styles.css` e procure por:

```css
/* Cor principal (roxo) */
#6366f1

/* Mudar para sua cor preferida */
#FF6B35   /* Laranja vibrante */
#00A86B   /* Verde */
#0066FF   /* Azul */
#FF1493   /* Rosa */
```

### Adicionar seus Cursos

Abra `js/main.js` e procure pela variável `courses`:

```javascript
const courses = [
    {
        id: 1,
        title: 'SEU CURSO AQUI',
        instructor: 'Seu Nome',
        category: 'programacao',
        description: 'Descrição do seu curso',
        price: 99.90,
        originalPrice: 149.90,
        // ... mais dados
    },
    // Adicione mais cursos aqui
];
```

### Integrar MercadoPago (PIX)

1. Crie conta em: https://www.mercadopago.com.br
2. Vá em **Configurações → Credenciais**
3. Copie sua **Public Key**
4. Abra `js/checkout.js` e procure por:

```javascript
const MP_PUBLIC_KEY = 'SEU_PUBLIC_KEY_AQUI';
```

5. Cole sua chave:

```javascript
const MP_PUBLIC_KEY = 'pub_XXXXXXXXXXXXX';
```

---

## 🌐 Fazer Deploy (Colocar No Ar)

### Com Netlify (Recomendado - Grátis)

1. Crie conta em: https://app.netlify.com
2. Suba seus arquivos para GitHub (ou arraste direto)
3. Netlify faz deploy automático
4. Seu site fica em: `seu-site.netlify.app`
5. Para usar domínio próprio, adicione o arquivo `CNAME` com `gabrielacademy.com` (já incluído) e aponte o domínio no painel da Netlify/registradora.

### Com Vercel

1. Acesse: https://vercel.com
2. Conecte seu GitHub
3. Deploy automático em: `seu-site.vercel.app`

---

## 💾 Dados Armazenados

O site usa **LocalStorage** para salvar dados localmente:

- **Carrinho**: Armazenado no navegador
- **Pedidos**: Histórico de compras
- **Desconto**: Cupom aplicado

⚠️ **Nota**: Dados são perdidos se limpar cache do navegador

---

## 📊 Funcionalidades Avançadas

### Adicionar Mais Cursos
Abra `js/main.js` e adicione ao array `courses`

### Criar Relatório de Vendas
Os pedidos ficam em `localStorage.orders` - você pode exportar

### Integrar Email
Use serviço como SendGrid ou Mailchimp para enviar confirmações

### Adicionar Certificado Digital
Crie sistema que gera PDF após compra

### Gerar PDFs dos Cursos (Downloads)

1. Abra o site com Live Server ou faça deploy (Netlify/Vercel).
2. Acesse a página `downloads.html`.
3. Clique em "Gerar PDF" ao lado do curso desejado — o PDF será gerado no seu navegador e baixado automaticamente.

Observação: a geração usa a biblioteca `html2pdf.js` e não envia seus dados para servidores.

---

## ⚙️ Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet (para MercadoPago)
- Nenhum servidor necessário!

---

## 🐛 Troubleshooting

**P: Cupom não funciona**
- R: Certifique-se que está digitando TUDO EM MAIÚSCULAS

**P: Carrinho desapareceu**
- R: Você pode ter limpado o cache. Adicione os cursos novamente

**P: Site lento**
- R: Atualize o navegador (F5) ou limpe o cache

**P: MercadoPago não funciona**
- R: Adicione sua chave real em `js/checkout.js`

---

## 📞 Suporte

Se tiver dúvidas:
1. Verifique a estrutura de arquivos
2. Abra o console (F12) e procure por erros
3. Teste em navegador diferente

## ✉️ Entrega Automática por Email (SendGrid)

Para ativar o envio automático de e-mails com os cursos após a compra, siga estes passos:

1. Crie uma conta no SendGrid e gere uma API Key (Full Access ou Mail Send).
2. No painel do Netlify do seu site, em Settings → Build & Deploy → Environment, adicione a variável `SENDGRID_API_KEY` com o valor da sua chave.
3. Publicar o site no Netlify (conecte repositório ou faça upload direto). A função serverless `sendEmail` irá usar a chave para enviar o e-mail.

Observações:
- A função envia o conteúdo dos cursos diretamente no corpo do e-mail (em HTML). Caso queira anexos em PDF, precisamos gerar os PDFs server-side — posso adicionar isso se autorizar instalar dependências e configurar a função.
- Nunca exponha sua `SENDGRID_API_KEY` no frontend; sempre configure como variável de ambiente no Netlify.


---

## 📄 Licença

Este código é seu! Use, modifique e venda como desejar.

---

## 🎉 Próximos Passos

1. ✅ Customize com seu nome/cores
2. ✅ Adicione seus próprios cursos
3. ✅ Configure MercadoPago
4. ✅ Faça deploy na Netlify
5. ✅ Comece a vender!

---

**Desenvolvido com ❤️**  
Boa sorte vendendo seus cursos! 🚀
