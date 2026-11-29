# Ligar o formulário à planilha (Pedro, uns 3 minutos)

1. No Google Drive, entre em **Muse - GERAL** e crie uma **Planilha Google** chamada `Muse - Lista de espera`.
2. Na planilha, abra **Extensões → Apps Script**.
3. Apague o que estiver no editor, cole todo o conteúdo de `Code.gs` (desta pasta) e clique em **Salvar**.
4. No menu de funções lá em cima, escolha **setup** e clique em **Executar**.
   - O Google vai pedir autorização. Escolha a sua conta e clique em **Avançado → Acessar o projeto → Permitir**.
   - O aviso aparece porque o script é seu e não foi publicado na loja do Google. É normal.
5. Clique em **Implantar → Nova implantação**.
   - Em **tipo**, clique na engrenagem e escolha **App da Web**.
   - Em **Executar como**, escolha **Eu**.
   - Em **Quem pode acessar**, escolha **Qualquer pessoa**.
   - Clique em **Implantar**.
6. Copie a **URL do app da Web**, que termina em `/exec`, e mande para o Claude.

Para conferir: abra essa URL no navegador. Ela deve mostrar `{"ok":true,"servico":"Muse lista de espera"}`.

**Se mudar o código depois:** em Implantar → Gerenciar implantações, edite a implantação e escolha "Nova versão". Assim a URL continua a mesma.

**O que a planilha guarda:** data e hora, nome, e-mail, WhatsApp, cidade, perfil (pilota, garupa ou os dois), o consentimento e de qual página veio a inscrição. Se o mesmo e-mail se inscrever de novo, a planilha não cria uma linha repetida.
