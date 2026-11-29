# Landing page Muse: lista de espera (design)

29/11/2026 · usemuseoficial.com

## Para que serve
Juntar mulheres interessadas na Muse até o lançamento (julho de 2027). Elas são avisadas primeiro do teste nos encontros (março de 2027) e da abertura das vendas. A lista também mostra quem são (pilota, garupa, cidade).

**Sucesso:** gente se inscrevendo, com os dados chegando certinhos à planilha, e a página transmitindo a marca sem nenhuma foto.

**Não é objetivo agora:** vender, cobrar sinal, ter loja, blog ou várias páginas.

**Fracasso, mesmo funcionando:**
- prometer o que ainda não existe, como proteção "certificada" antes do ensaio, números falsos ou "restam X vagas";
- parecer site genérico de template;
- perder inscrições sem perceber.

## Abordagens consideradas
- **A. Formulário que grava numa planilha do Google Drive, via Google Apps Script. ESCOLHIDA pelo Pedro.** É grátis, os dados ficam com a Muse e dá para exportar para uma ferramenta de e-mail no lançamento.
- B. Brevo ou Mailchimp: tem e-mail automático, mas é mais uma conta e mais configuração para uma lista ainda pequena.
- C. Tally ou Formspree embutido: fica com a cara de outra ferramenta, os planos grátis têm limite e os dados ficam com terceiros.

## Decidido com o Pedro
- O site é feito em React. Foi sugestão do Tiago, no lugar de WordPress.
- Os contatos vão para uma planilha no Drive.
- Os campos do formulário são:
  - nome;
  - e-mail;
  - WhatsApp (opcional);
  - cidade;
  - "pilota, garupa ou os dois";
  - caixa de consentimento LGPD.
- O site fica no ar em **usemuseoficial.com**, na Hostinger.
- **Só o Gustavo tem acesso à Hostinger.** Quando a página estiver pronta, ela vai para ele por e-mail: o `.zip` e o passo a passo de publicação.

## Calls do Claude (podem ser mudadas)
- **Ferramentas:** Vite + React, uma página só. O resultado é estático, então a Hostinger serve sem configuração especial.
- **Seções, nesta ordem:**
  1. Abertura: logo, "Da garupa ao mundo.", a calça feita só para mulheres, "chega em 2027" e o botão.
  2. Manifesto: o texto "escolher entre segurança, estética e identidade".
  3. O que estamos fazendo: modelagem testada sentada, proteção que vai ser ensaiada pela EN 17092, e descer da moto e entrar no restaurante.
  4. O caminho: protótipo, teste nos encontros, lançamento.
  5. O formulário.
  6. Rodapé: Instagram, contato e aviso de privacidade.
- **Visual:**
  - guia de marca v3: areia, mata, terra, ipê e asfalto, com Fraunces e Inter;
  - estampa de curvas de nível, logo "Subida" e os 5 objetos;
  - sem fotos.
- **Benefício de entrar na lista:** ser avisada primeiro e ter prioridade no Lote Fundadoras. É proposta, ainda não está decidido nos documentos.
- **Privacidade:** a página explica para que os dados servem e como pedir para sair.
- **Proteção contra robôs:** um campo escondido no formulário, sem CAPTCHA.
- **Ordem do trabalho:**
  1. Escrevo o script da planilha e o Pedro autoriza na conta Google dele, já que a pasta Muse - GERAL é dele. Ele me passa o link gerado.
  2. Eu monto e testo a página com esse link.
  3. Gero o `.zip`.
  4. Mando por e-mail ao Gustavo.
- **Se houver só o domínio, sem plano de hospedagem:** o passo a passo enviado ao Gustavo cobre essa alternativa.

## Para quem for construir
- O texto final de cada seção.
- O layout no celular.
- As animações discretas.
- O SEO básico (título, descrição, imagem de compartilhamento) e o favicon com o símbolo.
- A mensagem de sucesso e a de erro do formulário.
