# Landing page Muse: lista de espera. Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Objetivo:** uma página única em usemuseoficial.com que inscreve mulheres na lista de espera da Muse. Cada inscrição vira uma linha numa planilha do Drive.

**Arquitetura:**
- Vite + React gera arquivos estáticos (`dist/`).
- O formulário envia um POST `text/plain` com JSON para um Web App do Google Apps Script. O `text/plain` evita o preflight de CORS. O script grava na planilha "Muse - Lista de espera".
- O código fica num repositório no GitHub.
- Um GitHub Action compila a cada push na `main` e publica o `dist/` na branch `publicar`. A Hostinger puxa essa branch pela integração Git do hPanel, ou o Gustavo sobe o `.zip`.

**Stack:** Node 26, Vite 6, React 19, Vitest + Testing Library, Google Apps Script e GitHub Actions.

**Spec:** `founder/landing/2026-11-29-landing-lista-de-espera-design.md`. O spec e este plano são copiados para `docs/` do repositório.

**Pasta do repositório:** `D:\Claude\poderosa\founder\landing\usemuseoficial\`

## Restrições globais
- **Idioma:** português do Brasil, na voz do guia de marca v3. Sem superlativos vazios.
- **Paleta:** areia #F2EADF, mata #22483A, terra #7B3A26, ipê #E0A93B, asfalto #1B2228, linha #CDBFA9, texto2 #4E4A44.
- **Tipografia:** Fraunces nos títulos e Inter no texto, pelo Google Fonts.
- **Imagens:** nenhuma foto. Usar só o logo "Subida", o símbolo, a estampa de curvas de nível e os 5 objetos de `founder/`.
- **Proteção:** escrever sempre "vai ser ensaiada pela norma europeia EN 17092". Nunca "certificada" nem "aprovada".
- **Sem números falsos:** sem contador, sem "restam X" e sem depoimentos.
- **Benefício da lista:** "ser avisada primeiro e ter prioridade no Lote Fundadoras".
- **Campos do formulário:**
  - `nome` (obrigatório);
  - `email` (obrigatório);
  - `whatsapp` (opcional);
  - `cidade` (obrigatório);
  - `perfil`, com os valores `pilota`, `garupa` ou `os dois` (obrigatório);
  - `consentimento`: caixa obrigatória, que nunca vem marcada;
  - `site`: campo armadilha contra robôs, escondido.
- **Colunas da planilha, nesta ordem:** `data_hora`, `nome`, `email`, `whatsapp`, `cidade`, `perfil`, `consentimento`, `origem`.

## Foco da revisão
1. **E-mail com espaços ou maiúsculas, ou repetido.** Normalizar com trim e minúsculas. Se o e-mail já estiver na lista, o script responde `{ok:true, repetido:true}` sem duplicar a linha, e a página agradece do mesmo jeito.
2. **Duplo clique ou Enter duas vezes.** O botão fica desabilitado enquanto envia, e sai um POST só.
3. **Script fora do ar ou sem internet.** Mostrar o erro "Não conseguimos registrar agora. Tente de novo em instantes." e manter o que ela digitou.
4. **WhatsApp em qualquer formato,** como "(11) 9 9999-9999" ou "+55 11...". Aceitar e guardar só os dígitos. Com menos de 10 dígitos, aparece erro no campo.
5. **Celular.** Usar `type=email`, `inputmode=tel` e `autocomplete` certos. Nada estoura a largura em 360 px.

---

### Tarefa 1: Projeto, repositório e marca
**Arquivos:**
- Criar: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles/tokens.css`, `public/marca/*`, `.gitignore`, `README.md` e `docs/` (spec e plano).

- [ ] Rodar `npm create vite@latest . -- --template react`. Depois `npm i -D vitest @testing-library/react @testing-library/user-event jsdom` e configurar `test.environment='jsdom'`.
- [ ] Copiar para `public/marca/`:
  - o logo horizontal e o negativo (`founder/logo`);
  - o símbolo, que também vira o favicon;
  - o SVG `estampas/curvas-de-nivel/muse-curvas-de-nivel_mata-sobre-areia.svg` e a variante areia sobre mata;
  - os 5 objetos.
- [ ] Criar `tokens.css` com as variáveis da paleta e das fontes.
- [ ] Rodar `git init -b main` e fazer o primeiro commit.
- [ ] Verificar: `npm run build` termina sem erro e `npm test` roda.

### Tarefa 2: Lógica do formulário (`src/lib/inscricao.js`)
**Produz:**
- `normalizar(dados) -> dados`: e-mail com trim e minúsculas; WhatsApp só com dígitos.
- `validar(dados) -> {ok:boolean, erros:{[campo]:string}}`
- `enviar(dados, {endpoint, fetchImpl=fetch}) -> Promise<{ok:boolean, repetido?:boolean}>`. Lança um erro em falha de rede ou de HTTP.

- [ ] Testes em `src/lib/inscricao.test.js`:
  - `validar({})` dá erro em `nome`, `email`, `cidade`, `perfil` e `consentimento`;
  - o e-mail `" Ana@X.com "` fica `"ana@x.com"` e é válido;
  - o WhatsApp `"(11) 9 9999-9999"` vira `"11999999999"`;
  - um WhatsApp com 8 dígitos dá erro;
  - um WhatsApp vazio passa;
  - com `site` preenchido, `enviar` resolve `{ok:true}` sem chamar o fetch;
  - `enviar` faz POST com `Content-Type: text/plain;charset=utf-8` e o body em JSON;
  - quando o fetch rejeita, `enviar` lança o erro.
- [ ] Ver os testes falharem, implementar e ver passarem. Commit.

### Tarefa 3: Script da planilha (`apps-script/Code.gs` + `apps-script/LEIA-ME.md`)
- [ ] `doPost(e)`:
  - faz o parse de `e.postData.contents`;
  - ignora quando `site` está preenchido;
  - valida os campos obrigatórios;
  - procura o e-mail na coluna C;
  - se o e-mail for novo, faz `appendRow` na ordem das colunas acima.
  - **Respostas:** `ContentService` em JSON, `{ok:true}` ou `{ok:true, repetido:true}`, ou `{ok:false, erro}`.
  - **Concorrência:** usar `LockService` para dois envios simultâneos não se atrapalharem.
- [ ] `setup()`: cria o cabeçalho na aba "Inscrições" se ela estiver vazia.
- [ ] Escrever o LEIA-ME para o Pedro. Os passos são:
  1. Criar a planilha "Muse - Lista de espera" em Muse - GERAL.
  2. Abrir Extensões → Apps Script e colar o código.
  3. Rodar `setup`.
  4. Implantar como app da Web: executar como eu, acesso "Qualquer pessoa".
  5. Copiar a URL e mandar para o Claude.
- [ ] A URL entra em `.env` como `VITE_ENDPOINT`. Ela é pública por natureza e pode ir para o repositório.
- [ ] Verificar depois do deploy: `curl -L -d '{json de teste}'` responde `ok:true` e aparece uma linha na planilha. Apagar a linha de teste depois.

### Tarefa 4: Seções da página
**Arquivos:**
- `src/secoes/Abertura.jsx`, `Manifesto.jsx`, `Fazendo.jsx`, `Caminho.jsx`, `Formulario.jsx`, `Rodape.jsx`;
- os estilos em `src/styles/*.css`.

**Consome:** `normalizar`, `validar` e `enviar` da Tarefa 2.

- [ ] **Teste de `Formulario`:**
  - quem envia vazio vê as mensagens de erro e o fetch não é chamado;
  - quem envia válido vê o botão desabilitado e depois a mensagem "Pronto, você está na lista.";
  - quando o fetch rejeita, aparece a mensagem de erro e os campos continuam preenchidos.
- [ ] **Abertura:**
  - o logo;
  - o título "Da garupa ao mundo.";
  - o subtítulo sobre a calça de mototurismo feita só para mulheres, que chega em 2027;
  - o botão que rola até o formulário;
  - a estampa de curvas de nível.
- [ ] **Manifesto:** "Por que as mulheres precisam escolher entre segurança, estética e identidade para viver a estrada?"
- [ ] **O que estamos fazendo, em 3 cartões:**
  1. Modelagem testada sentada, pilotando e na garupa.
  2. Proteção: a calça vai ser ensaiada pela EN 17092, com protetores de joelho e quadril removíveis.
  3. Desce da moto e entra no restaurante.
- [ ] **Caminho:**
  - Jan/27: protótipo;
  - Mar/27: teste nos encontros de moto;
  - Jul/27: lançamento e Lote Fundadoras.
- [ ] **Rodapé:**
  - o Instagram, com a URL a confirmar com o Pedro (fica marcado com TODO no README);
  - o e-mail de contato;
  - o aviso de privacidade: os dados servem só para avisar sobre a Muse, e para sair basta responder qualquer e-mail ou escrever para o contato.
- [ ] **Metadados:** `<title>`, `meta description`, Open Graph com uma imagem 1200×630 gerada da marca, o favicon e `lang="pt-BR"`.
- [ ] Rodar os testes até passarem. Commit.

### Tarefa 5: Verificação no navegador
- [ ] Rodar `npm run dev` e abrir no painel do navegador.
  - **Em 1440 px, 768 px e 375 px:** a página não estoura a largura, o contraste está certo, o foco aparece ao navegar com Tab e o envio de teste funciona.
  - **Com o endpoint real:** uma inscrição, depois a mesma de novo, que deve aparecer como repetida.
- [ ] Rodar `npm run build && npx vite preview` e conferir a versão compilada também.
- [ ] Apagar as linhas de teste da planilha.

### Tarefa 6: Publicação
- [ ] Criar `.github/workflows/publicar.yml`:
  - roda a cada push na `main`;
  - executa `npm ci`, `npm test` e `npm run build`;
  - publica o `dist/` na branch `publicar` com `peaceiris/actions-gh-pages@v4` e `publish_branch: publicar`;
  - inclui um `.htaccess` com o redirecionamento para https.
- [ ] Gerar o `usemuseoficial-site.zip` a partir do `dist/`.
- [ ] Escrever o `PUBLICAR.md` para o Gustavo, com dois caminhos:
  - **A:** hPanel → Avançado → Git, apontando para o repositório, branch `publicar` e pasta `public_html`, com deploy automático.
  - **B:** Gerenciador de arquivos → `public_html` → enviar o `.zip` e extrair.
  - Nos dois: ativar o SSL.
  - Se houver só o domínio, sem plano: contratar a hospedagem mais simples ou apontar o DNS para a Vercel.
- [ ] Criar o repositório no GitHub e dar push. Isso depende do Pedro autenticar o `git`/`gh` e do usuário do GitHub do Gustavo.
- [ ] Mandar e-mail ao Gustavo com o link do repositório, o `.zip` anexado e o `PUBLICAR.md` no corpo.
