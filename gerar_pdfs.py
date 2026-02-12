#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para gerar PDFs dos cursos
Converte arquivos .txt em PDFs com formatação profissional
"""

import os
from pathlib import Path

try:
    from reportlab.lib.pagesizes import letter, A4
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.units import inch
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
    from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
    from reportlab.lib import colors
except ImportError:
    print("❌ Erro: reportlab não está instalado")
    print("Execute: pip install reportlab")
    exit(1)

# Definir caminhos
CURSOS_DIR = Path(__file__).parent / "cursos"
PDFS_DIR = Path(__file__).parent / "pdfs"
PDFS_DIR.mkdir(exist_ok=True)

# Lista de cursos
CURSOS = [
    "de-r0-ate-r500-em-20-dias",
    "como-criar-seu-primeiro-site",
    "google-ads-para-iniciantes",
    "criando-landing-pages-que-vendem",
    "social-media-para-vendas",
    "email-marketing-que-funciona",
    "copywriting-para-conversao",
    "mentalidade-do-empreendedor-digital"
]

def normalizar_titulo(nome_arquivo):
    """Converte nome do arquivo em título legível"""
    return nome_arquivo.replace("-", " ").title()

def ler_curso(nome_arquivo):
    """Lê conteúdo do arquivo de curso"""
    caminho = CURSOS_DIR / f"{nome_arquivo}.txt"
    if not caminho.exists():
        print(f"⚠️  Arquivo não encontrado: {caminho}")
        return None
    
    with open(caminho, 'r', encoding='utf-8') as f:
        return f.read()

def criar_pdf(nome_arquivo, conteudo):
    """Cria PDF formatado do curso"""
    titulo = normalizar_titulo(nome_arquivo)
    caminho_pdf = PDFS_DIR / f"{nome_arquivo}.pdf"
    
    # Criar documento
    doc = SimpleDocTemplate(
        str(caminho_pdf),
        pagesize=A4,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=1*inch,
        bottomMargin=0.75*inch,
        title=titulo
    )
    
    # Estilos
    styles = getSampleStyleSheet()
    
    # Estilo customizado para título
    titulo_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#6366f1'),
        spaceAfter=30,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    # Estilo para subtítulo
    subtitulo_style = ParagraphStyle(
        'Subtitle',
        parent=styles['Normal'],
        fontSize=12,
        textColor=colors.HexColor('#6b7280'),
        spaceAfter=20,
        alignment=TA_CENTER,
        fontName='Helvetica-Oblique'
    )
    
    # Estilo para corpo
    corpo_style = ParagraphStyle(
        'BodyText',
        parent=styles['Normal'],
        fontSize=11,
        alignment=TA_JUSTIFY,
        spaceAfter=12,
        leading=16
    )
    
    # Estilo para headings
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=colors.HexColor('#6366f1'),
        spaceAfter=10,
        spaceBefore=12,
        fontName='Helvetica-Bold'
    )
    
    # Construir elementos
    elementos = []
    
    # Cabeçalho
    elementos.append(Paragraph(titulo, titulo_style))
    elementos.append(Paragraph("Gabriel Academy - Sua Academia de Cursos Online Premium", subtitulo_style))
    elementos.append(Spacer(1, 0.3*inch))
    
    # Processar conteúdo
    linhas = conteudo.split('\n')
    for linha in linhas:
        linha = linha.strip()
        
        if not linha:
            elementos.append(Spacer(1, 0.1*inch))
            continue
        
        # Detectar tipos de linha
        if linha.startswith('# '):
            # Heading 1
            texto = linha[2:].strip()
            elementos.append(Paragraph(texto, titulo_style))
            elementos.append(Spacer(1, 0.2*inch))
        
        elif linha.startswith('## '):
            # Heading 2
            texto = linha[3:].strip()
            elementos.append(Paragraph(texto, heading_style))
            elementos.append(Spacer(1, 0.1*inch))
        
        elif linha.startswith('### '):
            # Heading 3
            texto = linha[4:].strip()
            h3_style = ParagraphStyle(
                'H3',
                parent=styles['Heading3'],
                fontSize=12,
                textColor=colors.HexColor('#374151'),
                spaceAfter=8,
                fontName='Helvetica-Bold'
            )
            elementos.append(Paragraph(texto, h3_style))
        
        elif linha.startswith('| '):
            # Tabela (simplificado - ignorar por enquanto)
            continue
        
        else:
            # Texto normal
            elementos.append(Paragraph(linha, corpo_style))
        
        # Quebra de página se necessário
        if len(elementos) > 100:
            elementos.append(PageBreak())
    
    # Footer com informações
    elementos.append(Spacer(1, 0.5*inch))
    footer_style = ParagraphStyle(
        'Footer',
        parent=styles['Normal'],
        fontSize=8,
        textColor=colors.HexColor('#9ca3af'),
        alignment=TA_CENTER
    )
    elementos.append(Paragraph(
        "Gabriel Academy © 2026 | Todos os direitos reservados | contato@gabrielacademy.com",
        footer_style
    ))
    
    # Gerar PDF
    try:
        doc.build(elementos)
        print(f"✅ PDF criado: {caminho_pdf.name}")
        return True
    except Exception as e:
        print(f"❌ Erro ao criar PDF: {e}")
        return False

def main():
    print("\n🎓 Gerando PDFs dos Cursos Gabriel Academy\n")
    print("=" * 50)
    
    total = len(CURSOS)
    sucesso = 0
    
    for curso in CURSOS:
        print(f"\n📖 Processando: {normalizar_titulo(curso)}...")
        
        conteudo = ler_curso(curso)
        if conteudo:
            if criar_pdf(curso, conteudo):
                sucesso += 1
        else:
            print(f"⚠️  Pulando {curso}")
    
    print("\n" + "=" * 50)
    print(f"\n✨ Conclusão: {sucesso}/{total} PDFs criados com sucesso!")
    print(f"📁 PDFs salvos em: {PDFS_DIR}")
    print("\n✅ Próximo passo: Testado os PDFs!")

if __name__ == "__main__":
    main()
