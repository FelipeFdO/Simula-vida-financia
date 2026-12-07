# 💰 Simulador de Vida Financeira (8º Ano)

Um simulador web educativo e interativo criado para aulas de **Educação Financeira do 8º ano**. Os alunos gerenciam a própria vida financeira mês a mês ao longo de **2 anos (24 meses)** ou **3 anos (36 meses)**, equilibrando renda, gastos fixos, lazer, investimentos, imprevistos e bem-estar.

🔗 **Acesse o simulador online:**  
👉 **https://felipefdo.github.io/Simula-vida-financia/**

*(Funciona no celular, tablet e computador — inclusive offline se você baixar os arquivos e abrir o `index.html`.)*

---

## 🎯 O que os alunos praticam

- **Planejamento mensal:** decidir quanto gastar em lazer e extras vs. quanto poupar/investir (*Poupança* a 0,5% a.m. ou *Tesouro/CDB* a 0,85% a.m.).
- **Renda e qualificação:** escolher entre rotina normal, bicos, Jovem Aprendiz (a partir do Mês 6) ou cursos de capacitação que aumentam a renda permanente após 3 meses.
- **Imprevistos e dívidas:** lidar com situações inesperadas do dia a dia e entender o impacto dos juros compostos de dívidas (8% ao mês) quando a conta fecha negativa.
- **Equilíbrio e bem-estar:** evitar cortar 100% do lazer ou trabalhar em excesso, usando a **🛒 Lojinha & Experiências** para recuperar bem-estar ou comprar melhorias estratégicas.
- **Metas encadeadas:** conquistar um objetivo inicial (celular, curso, reserva, notebook) e escolher novos desafios na sequência.
- **Visualização de dados:** acompanhar o gráfico de evolução do patrimônio, a distribuição de gastos e o extrato completo mês a mês.

---

## 👩‍🏫 Passo a passo para outros professores usarem

### 1. Em sala de aula (uso imediato)
1. Abra o link **https://felipefdo.github.io/Simula-vida-financia/** no projetor ou computador da sala.
2. Clique no botão **📱 QR Code** no canto superior direito para projetar o QR Code na lousa e os alunos abrirem direto no celular.
3. Peça para cada aluno:
   - Digitar seu **nome/apelido** e montar seu **bonequinho**;
   - Escolher a duração (**2 anos** é ideal para caber em 1 aula de 50 minutos);
   - Escolher o perfil (**Adolescente / Jovem** ou **Jovem Adulto**) e seu **objetivo principal**.
4. Ao final da simulação, os alunos podem:
   - Analisar o **Relatório Final** com o gráfico de evolução do patrimônio;
   - Baixar o histórico individual em **📥 Exportar CSV** (na aba **📜 Extrato**).

---

### 2. Como receber os resultados na sua própria Planilha do Google (opcional)

Se você quiser coletar automaticamente os resultados da sua turma em uma planilha sua:

1. **Crie sua Planilha no Google:** siga o passo a passo de 2 minutos em [`INSTRUCOES_PLANILHA_GOOGLE.md`](./INSTRUCOES_PLANILHA_GOOGLE.md) para adicionar o **Google Apps Script** e gerar a sua URL (`/exec`).
2. **Conecte ao simulador de duas formas:**
   - **Sem mexer em código (por link):** passe a URL da sua planilha no final do relatório clicando em *"Configuração do professor (URL do Google Apps Script)"*, ou compartilhe o link com `?sheet=SUA_URL_EXEC` no final.
   - **Deixando fixo no seu próprio GitHub Pages (recomendado):**
     1. Clique em **Fork** no topo deste repositório para copiar o projeto para a sua conta do GitHub.
     2. No arquivo `app.js`, substitua a URL em `DEFAULT_GOOGLE_SCRIPT_URL` pela URL `/exec` da sua planilha.
     3. Ative o **GitHub Pages** em *Settings → Pages → Branch: `main` / `(root)`* e compartilhe o seu novo link com a turma.

---

## 📁 Estrutura dos arquivos

- `index.html` — Estrutura da tela inicial, abas do simulador e modais.
- `styles.css` — Layout responsivo para celular e computador.
- `app.js` — Lógica financeira, perfis, eventos, gráficos SVG e envio para o Google Sheets.
- `INSTRUCOES_PLANILHA_GOOGLE.md` — Código pronto do Apps Script para integração com Google Sheets.
