// pdfGenerator.js
// Gera PDF a partir dos arquivos de curso em /cursos/*.txt usando html2pdf (client-side)

async function fetchCourseText(filePath) {
    const res = await fetch(filePath);
    if (!res.ok) throw new Error('Falha ao carregar o arquivo: ' + filePath);
    return await res.text();
}

function buildHtmlForPdf(title, content) {
    return `
    <div style="font-family: Arial, Helvetica, sans-serif; color:#111; padding:20px;">
        <h1 style="text-align:center; color:#6366f1;">${title}</h1>
        <hr style="border:none; height:6px; background:linear-gradient(90deg,#6366f1,#a855f7); margin:10px 0 20px;">
        <div style="font-size:14px; line-height:1.6; white-space:pre-wrap;">${escapeHtml(content)}</div>
    </div>
    `;
}

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/\n/g, '<br>');
}

async function generatePdfFromTxt(filePath, outputName, title) {
    try {
        const txt = await fetchCourseText(filePath);
        const html = buildHtmlForPdf(title, txt);

        const container = document.createElement('div');
        container.innerHTML = html;
        container.style.width = '800px';

        // usar html2pdf.js (bundle) - precisa estar carregado na página
        const opt = {
            margin:       10,
            filename:     outputName,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'pt', format: 'a4', orientation: 'portrait' }
        };

        // mostra loading simples
        showPdfLoading(true, outputName);

        await html2pdf().set(opt).from(container).save();

        showPdfLoading(false, outputName, true);
    } catch (err) {
        showPdfLoading(false, outputName, false);
        console.error(err);
        alert('Erro ao gerar PDF: ' + err.message);
    }
}

function showPdfLoading(show, name, success) {
    const el = document.getElementById('pdfStatus');
    if (!el) return;
    if (show) {
        el.textContent = `Gerando ${name}... aguarde`;
    } else if (success) {
        el.textContent = `PDF ${name} gerado com sucesso.`;
        setTimeout(()=> el.textContent = '', 3000);
    } else {
        el.textContent = `Falha ao gerar ${name}.`;
        setTimeout(()=> el.textContent = '', 3000);
    }
}

// Mapeamento de cursos -> arquivos (ajuste se renomear os arquivos)
const COURSE_PDFS = [
    { title: 'De R$0 até R$500 em 20 Dias', file: 'cursos/de-r0-ate-r500-em-20-dias.txt', name: 'De_R0_ate_R500_em_20_Dias.pdf' },
    { title: 'Como Criar Seu Primeiro Site', file: 'cursos/como-criar-seu-primeiro-site.txt', name: 'Como_Criar_Seu_Primeiro_Site.pdf' },
    { title: 'Google Ads Para Iniciantes', file: 'cursos/google-ads-para-iniciantes.txt', name: 'Google_Ads_Para_Iniciantes.pdf' },
    { title: 'Criando Landing Pages que Vendem', file: 'cursos/criando-landing-pages-que-vendem.txt', name: 'Criando_Landing_Pages_Que_Vendem.pdf' },
    { title: 'Social Media para Vendas', file: 'cursos/social-media-para-vendas.txt', name: 'Social_Media_Para_Vendas.pdf' },
    { title: 'Email Marketing Que Funciona', file: 'cursos/email-marketing-que-funciona.txt', name: 'Email_Marketing_Que_Funciona.pdf' },
    { title: 'Copywriting para Conversão', file: 'cursos/copywriting-para-conversao.txt', name: 'Copywriting_Para_Conversao.pdf' },
    { title: 'Mentalidade do Empreendedor Digital', file: 'cursos/mentalidade-do-empreendedor-digital.txt', name: 'Mentalidade_Do_Empreendedor_Digital.pdf' }
];

// Função de utilidade usada pela página downloads.html
function initDownloadsPage() {
    const list = document.getElementById('pdfList');
    if (!list) return;
    COURSE_PDFS.forEach((c, i) => {
        const item = document.createElement('div');
        item.className = 'pdf-item';
        item.innerHTML = `
            <div class="pdf-title">${escapeHtml(c.title)}</div>
            <div class="pdf-actions">
                <button class="btn btn-secondary" onclick="generatePdfFromTxt('${c.file}','${c.name}','${c.title}')">Gerar PDF</button>
            </div>
        `;
        list.appendChild(item);
    });
}

// expor para console se necessário
window.generatePdfFromTxt = generatePdfFromTxt;
window.initDownloadsPage = initDownloadsPage;
