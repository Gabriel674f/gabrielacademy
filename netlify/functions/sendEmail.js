const fs = require('fs');
const path = require('path');

exports.handler = async function(event) {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const data = JSON.parse(event.body);
    const { orderId, email, customer, courses, total } = data;

    if (!process.env.SENDGRID_API_KEY) {
      return { statusCode: 500, body: 'SENDGRID_API_KEY não configurado no ambiente' };
    }

    // Construir corpo do email com os conteúdos dos cursos (inline)
    let html = `<h2>Obrigado pela compra — Pedido ${orderId}</h2>`;
    html += `<p>Olá ${customer || ''},</p>`;
    html += `<p>Recebemos seu pagamento no valor de R$ ${Number(total).toFixed(2)}. Abaixo estão os conteúdos dos cursos adquiridos.</p>`;

    for (const title of courses) {
      // tentar mapear nome para arquivo em /cursos pelo título simplificado
      const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      // procurar arquivo que contenha parte do título
      const cursosDir = path.join(__dirname, '..', '..', 'cursos');
      const files = fs.readdirSync(cursosDir);
      const match = files.find(f => f.toLowerCase().includes(safeName) || f.toLowerCase().includes(title.split(' ')[0].toLowerCase()));
      let content = '';
      if (match) {
        content = fs.readFileSync(path.join(cursosDir, match), 'utf8');
      } else {
        // fallback: pegar arquivo com 'de-r0' ou o primeiro arquivo que contenha o título parcial
        content = 'Conteúdo disponível em downloads.html no site. Se preferir, responda este e-mail para receber o arquivo em anexo.';
      }

      html += `<hr><h3>${title}</h3><pre style="white-space:pre-wrap; font-family:Arial;">${escapeHtml(content)}</pre>`;
    }

    html += `<hr><p>Se tiver dúvidas responda este e-mail ou fale conosco via WhatsApp: https://wa.me/55119458762241</p>`;

    // Enviar via SendGrid
    const payload = {
      personalizations: [{ to: [{ email }], subject: `Seu pedido ${orderId} - Gabriel Academy` }],
      from: { email: 'bielzindo033@gmail.com', name: 'Gabriel Academy' },
      content: [{ type: 'text/html', value: html }]
    };

    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      return { statusCode: res.status, body: `Erro SendGrid: ${text}` };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Email enviado' })
    };

  } catch (err) {
    return { statusCode: 500, body: String(err) };
  }
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
