# Script da planilha (lista de espera)

**Já está no ar desde 29/11/2026.** Este arquivo explica onde fica cada coisa e como mudar.

- **Planilha:** Drive › Muse - GERAL › 03 Comercial › `Muse - Lista de espera`, aba **Inscrições**. O fuso é São Paulo.
- **Script:** em script.google.com, projeto `Muse - Lista de espera (site)`, na conta do Pedro. É uma cópia de `Code.gs` desta pasta.
- **URL que o site usa:** fica em `.env.production` (`VITE_ENDPOINT`). Abra essa URL no navegador: ela deve mostrar `{"ok":true,"servico":"Muse lista de espera"}`.

## Para mudar o script

1. Edite o `Code.gs` aqui no repositório e cole a versão nova no editor do script.google.com.
2. Em **Implantar → Gerenciar implantações**, clique no lápis, escolha **Nova versão** e depois **Implantar**.

Assim a URL continua a mesma e o site não precisa mudar.

## O que a planilha guarda

- data e hora;
- nome;
- e-mail;
- WhatsApp;
- cidade;
- perfil (pilota, garupa ou os dois);
- consentimento;
- de qual página veio a inscrição.

Se o mesmo e-mail se inscrever de novo, a planilha não cria uma linha repetida.

## Se um dia precisar recriar do zero

1. Crie um projeto em script.google.com e cole o `Code.gs`. Troque o `PLANILHA_ID` se a planilha for outra.
2. Rode `setup` e autorize.
3. Em **Implantar → Nova implantação → App da Web**, escolha **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**.
4. Coloque a URL nova em `.env.production` e faça o push.
