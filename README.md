# usemuseoficial.com

Landing page da **Muse**, a lista de espera da calça de mototurismo feita para mulheres.
Feita em React com Vite: uma página só, estática.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm test         # testes do formulário
npm run build    # gera a pasta dist/ (o site pronto)
```

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Seções da página | `src/secoes/` (Abertura, Manifesto, Fazendo, Caminho, Lista, Rodape) |
| Validação e envio do formulário | `src/lib/inscricao.js` |
| Cores e tipografia (guia de marca v3) | `src/styles/base.css` |
| Logo, estampa e objetos | `public/marca/` |
| Instagram e e-mail do rodapé | `src/config.js` (vazio = não aparece) |
| Endereço da planilha | `.env.production`, na variável `VITE_ENDPOINT` |
| Script da planilha (Google Apps Script) | `apps-script/` (veja o LEIA-ME) |
| Como publicar na Hostinger | `PUBLICAR.md` |
| Design e plano | `docs/` |

## Como o site vai para o ar

Cada push na `main` dispara o GitHub Action `publicar.yml`. Ele testa, monta o site e grava a pasta `dist/` na branch `publicar`. A Hostinger puxa essa branch para a `public_html` (veja `PUBLICAR.md`).

## Regras da marca que o texto segue

- A calça **vai ser ensaiada** pela EN 17092. Não escrever "certificada" antes do ensaio.
- Sem contador falso, sem "restam X" e sem depoimento inventado.
- Sem fotos até existirem fotos reais da calça e das clientes.
