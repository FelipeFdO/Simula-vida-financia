# Como conectar o Simulador à sua Planilha do Google

Sim, funciona perfeitamente e de graça usando o **Google Apps Script** direto na sua planilha!

## Passo a passo (leva cerca de 2 minutos)

1. Crie uma nova planilha no [Google Sheets](https://sheets.google.com).
2. Na primeira linha (cabeçalho), você pode colocar as colunas:
   `Data/Hora` | `Nome` | `Turma` | `Perfil` | `Meses` | `Patrimônio Final` | `Total Investido` | `Rendimentos` | `Juros Pagos` | `Poupança (%)` | `Bem-estar (%)` | `Objetivo` | `Conquistado?`
3. No menu superior da planilha, clique em **Extensões** → **Apps Script**.
4. Apague o código que estiver lá e cole este código:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.dataHora,
    data.nome,
    data.turma,
    data.perfil,
    data.duracaoMeses,
    data.patrimonioFinal,
    data.totalInvestido,
    data.rendimentos,
    data.jurosPagos,
    data.taxaPoupancaPct,
    data.bemEstarFinal,
    data.objetivo,
    data.objetivoConquistado
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

5. Clique em **Implantar** (canto superior direito) → **Nova implantação**.
6. Em **Selecionar tipo**, escolha **App da Web**.
7. Configure:
   - **Executar como:** `Eu`
   - **Quem pode acessar:** `Qualquer pessoa`
8. Clique em **Implantar**, autorize o acesso à sua planilha e copie a **URL do app da Web** (termina com `/exec`).

## Como colocar a URL no simulador

Você tem duas opções fáceis:
- **Opção A (recomendada para a turma inteira):** Abra o arquivo `app.js`, cole a URL dentro de `DEFAULT_GOOGLE_SCRIPT_URL = 'SUA_URL_AQUI';` na linha 163 e salve. Assim todos os alunos já enviam direto sem precisar configurar nada!
- **Opção B (pelo navegador):** No relatório final, clique em *"Configuração do professor (URL do Google Apps Script)"*, cole a URL e clique em **Salvar URL**.
