# Como publicar o site em usemuseoficial.com (Gustavo)

O site é uma página só, já montada. A versão pronta para o ar fica:
- na branch **`publicar`** deste repositório, que é atualizada sozinha a cada mudança;
- no arquivo **`usemuseoficial-site.zip`**, que chegou anexado no e-mail.

Escolha **um** dos dois caminhos abaixo. O caminho A é melhor: você configura uma vez e as atualizações seguintes entram no ar sozinhas.

---

## Antes de começar: confira se há hospedagem

No hPanel, abra **Sites**.
- Se **usemuseoficial.com** aparece com um plano de hospedagem (Premium, Business etc.), siga em frente.
- Se o domínio só aparece em **Domínios**, sem site, vocês precisam do plano de hospedagem mais simples. Outra opção é avisar o Pedro para apontarmos o domínio para a Vercel, que é grátis.

## Caminho A: ligar ao GitHub (recomendado)

1. No hPanel, abra o site **usemuseoficial.com → Avançado → GIT**.
2. Em **Criar um novo repositório**, preencha:
   - **Repositório:** `https://github.com/<dono>/usemuseoficial.git` (o link está no e-mail);
   - **Branch:** `publicar`;
   - **Diretório:** deixe **vazio**, para o site ir direto para a `public_html`.
3. Clique em **Criar**. Depois, em **Gerenciar repositórios**, clique em **Implantar** (Deploy).
4. Ainda nessa tela, ative a **Implantação automática** e copie a **URL do webhook**.
5. No GitHub, abra o repositório → **Settings → Webhooks → Add webhook**.
   - Cole a URL em **Payload URL**.
   - Em **Content type**, escolha `application/json`.
   - Marque **Just the push event** e clique em **Add webhook**.

A partir daí, toda atualização do site entra no ar sozinha em 1 ou 2 minutos.

> **Se a Hostinger reclamar que a pasta `public_html` não está vazia:** abra o **Gerenciador de arquivos**, apague o `default.php` (e o `index.html` padrão, se houver) da `public_html` e tente de novo.
> **Se o repositório for privado:** a tela do GIT mostra uma **chave SSH**. Ela vai no GitHub em **Settings → Deploy keys → Add deploy key**. Depois disso, use o endereço SSH do repositório: `git@github.com:<dono>/usemuseoficial.git`.

## Caminho B: subir o .zip na mão

1. No hPanel, abra **Arquivos → Gerenciador de arquivos → `public_html`**.
2. Apague o `default.php` e o `index.html` que vierem de fábrica.
3. Clique em **Enviar** e escolha o `usemuseoficial-site.zip`.
4. Clique com o botão direito no arquivo enviado → **Extrair** → extraia aqui mesmo, na `public_html`. Depois apague o `.zip`.
5. Confira se o `index.html` ficou **direto** dentro da `public_html`, e não dentro de uma subpasta.

## Nos dois caminhos: ligar o cadeado (https)

No hPanel, em **Segurança → SSL**, instale o certificado grátis para **usemuseoficial.com**. Pode levar alguns minutos.

## Para conferir

1. Abra **https://usemuseoficial.com**: deve aparecer "A calça de mototurismo feita para mulheres."
2. Faça uma inscrição de teste com o seu e-mail.
3. Peça para o Pedro confirmar que ela chegou à planilha e apagar a linha de teste.
