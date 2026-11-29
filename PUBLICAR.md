# Como publicar o site em usemuseoficial.com (Gustavo)

O site é uma página só, já montada e testada. O formulário já grava na planilha da lista de espera.

A versão pronta para o ar fica em dois lugares:
- na branch **`publicar`** do repositório privado https://github.com/pedrocappellessofischer-create/usemuseoficial, que é atualizada sozinha a cada mudança;
- no arquivo **`usemuseoficial-site.zip`**, que chegou anexado no e-mail.

O **caminho A** é o melhor: você configura uma vez e as atualizações seguintes entram no ar sozinhas. O **caminho B** é mais rápido para colocar no ar hoje.

---

## 0. Antes de tudo

1. **Confira se há hospedagem.** No hPanel, abra **Sites**.
   - Se **usemuseoficial.com** aparece com um plano de hospedagem (Premium, Business etc.), siga em frente.
   - Se o domínio só aparece em **Domínios**, sem site, contrate o plano de hospedagem mais simples. Outra opção é avisar o Pedro para apontarmos o domínio para a Vercel, que é grátis.
2. **Ligue o cadeado (https) primeiro.** No hPanel, em **Segurança → SSL**, instale o certificado grátis para **usemuseoficial.com** e espere ficar ativo.
   - O site força o https. Sem o certificado, ele abriria com erro de segurança.
3. **Aceite o convite do GitHub** que chegou no seu e-mail. É ele que te dá acesso ao repositório.

## Caminho A: ligar ao GitHub (recomendado)

O repositório é **privado**, então a Hostinger precisa de uma chave para ler o código.

1. No hPanel, abra o site **usemuseoficial.com → Avançado → GIT**.
2. Copie a **chave SSH** que aparece no topo da página.
3. No GitHub, abra o repositório → **Settings → Deploy keys → Add deploy key**.
   - **Title:** Hostinger.
   - **Key:** cole a chave.
   - Deixe **Allow write access** desmarcado e clique em **Add key**.
4. Volte ao hPanel, em **GIT → Criar um novo repositório**, e preencha:
   - **Repositório:** `git@github.com:pedrocappellessofischer-create/usemuseoficial.git`;
   - **Branch:** `publicar`;
   - **Diretório:** deixe **vazio**, para o site ir direto para a `public_html`.
5. Clique em **Criar**. Depois, em **Gerenciar repositórios**, clique em **Implantar** (Deploy).
6. Ative a **Implantação automática** e copie a **URL do webhook**.
7. No GitHub, abra **Settings → Webhooks → Add webhook**.
   - Cole a URL em **Payload URL**.
   - Em **Content type**, escolha `application/json`.
   - Marque **Just the push event** e clique em **Add webhook**.

A partir daí, toda atualização do site entra no ar sozinha em 1 ou 2 minutos.

> **Se a Hostinger reclamar que a `public_html` não está vazia:** abra o **Gerenciador de arquivos**, apague o `default.php` (e o `index.html` padrão, se houver) da `public_html` e tente de novo.

## Caminho B: subir o .zip na mão

1. No hPanel, abra **Arquivos → Gerenciador de arquivos → `public_html`**.
2. Apague o `default.php` e o `index.html` que vierem de fábrica.
3. Clique em **Enviar** e escolha o `usemuseoficial-site.zip`.
4. Clique com o botão direito no arquivo enviado → **Extrair** → extraia aqui mesmo, na `public_html`. Depois apague o `.zip`.
5. Confira se o `index.html` ficou **direto** dentro da `public_html`, e não dentro de uma subpasta.
6. Confira também se o arquivo `.htaccess` veio junto. Ele fica escondido: ative "mostrar arquivos ocultos" no gerenciador.

## Para conferir

1. Abra **https://usemuseoficial.com**: deve aparecer "A calça de mototurismo feita para mulheres."
2. Faça uma inscrição de teste com o seu e-mail.
3. Avise o Pedro para conferir se ela chegou à planilha "Muse - Lista de espera" (Drive › 03 Comercial) e apagar a linha de teste.
