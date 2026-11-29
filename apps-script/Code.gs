/**
 * Muse · Lista de espera
 * Recebe as inscrições do site usemuseoficial.com e grava na aba "Inscrições".
 * Instalação: veja LEIA-ME.md nesta pasta.
 */

const ABA = 'Inscrições';
const COLUNAS = ['data_hora', 'nome', 'email', 'whatsapp', 'cidade', 'perfil', 'consentimento', 'origem'];
const PERFIS = ['pilota', 'garupa', 'os dois'];

/** Rode uma vez pelo editor: cria a aba e o cabeçalho. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
  if (aba.getLastRow() === 0) {
    aba.appendRow(COLUNAS);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
  }
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

const txt = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 200);

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return resposta({ ok: false, erro: 'json inválido' });
  }

  // Campo armadilha preenchido = robô. Responde ok sem gravar.
  if (txt(d.site)) return resposta({ ok: true });

  const lead = {
    nome: txt(d.nome, 120),
    email: txt(d.email, 160).toLowerCase(),
    whatsapp: txt(d.whatsapp, 20).replace(/\D/g, ''),
    cidade: txt(d.cidade, 120),
    perfil: txt(d.perfil, 20),
    consentimento: d.consentimento === true,
    origem: txt(d.origem, 300),
  };

  if (!lead.nome || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) || !lead.cidade ||
      PERFIS.indexOf(lead.perfil) < 0 || !lead.consentimento) {
    return resposta({ ok: false, erro: 'campos obrigatórios' });
  }

  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const aba = ss.getSheetByName(ABA) || (setup(), ss.getSheetByName(ABA));
    const ultima = aba.getLastRow();
    if (ultima > 1) {
      const emails = aba.getRange(2, 3, ultima - 1, 1).getValues();
      for (let i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).toLowerCase() === lead.email) return resposta({ ok: true, repetido: true });
      }
    }
    // Prefixo ' impede o Sheets de interpretar texto como fórmula ou número.
    const seguro = (v) => (typeof v === 'string' && v ? "'" + v : v);
    aba.appendRow([
      new Date(),
      seguro(lead.nome),
      seguro(lead.email),
      seguro(lead.whatsapp),
      seguro(lead.cidade),
      lead.perfil,
      lead.consentimento ? 'sim' : 'não',
      seguro(lead.origem),
    ]);
    return resposta({ ok: true });
  } finally {
    trava.releaseLock();
  }
}

/** Abrir a URL no navegador mostra que o script está no ar. */
function doGet() {
  return resposta({ ok: true, servico: 'Muse lista de espera' });
}
