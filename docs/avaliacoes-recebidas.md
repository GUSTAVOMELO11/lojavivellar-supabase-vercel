# Avaliações recebidas da Vivellar

O botão **Escrever uma avaliação** abre o formulário em português na página de qualquer produto ativo da Vivellar. Nome, nota de 1 a 5 e comentário são obrigatórios. E-mail, título e uma foto são opcionais. O formulário só carrega ao abrir; a foto é otimizada no navegador quando selecionada.

Depois de persistir o envio e, quando houver, a imagem privada, aparecem:

> Sua avaliação foi enviada com sucesso.
>
> Vamos analisar sua avaliação para ver se ela está em conformidade para ser aprovada.

Uma falha real mantém o comentário no formulário e permite tentar novamente. Repetir os mesmos dados com a mesma chave não duplica a avaliação. Editar os dados inicia uma nova tentativa. O cliente não recebe redirecionamento para WhatsApp ou e-mail.

## Análise pelo proprietário

Abra a loja no painel e entre em **Avaliações recebidas**. A lista tem as abas Pendentes, Aprovadas e Rejeitadas. Em **Analisar avaliação** é possível ler o comentário, consultar o e-mail privado e abrir a foto antes de decidir. A observação interna é opcional e não aparece na loja.

- **Aprovar e publicar** acrescenta o comentário e sua foto ao produto, preservando os comentários e as configurações existentes.
- **Rejeitar avaliação** mantém o envio privado.
- A aprovação não atribui o selo de compra confirmada.
- A edição manual dos comentários continua no catálogo. Reabra o produto antes de editar/salvar avaliações depois de aprovar novos envios, para trabalhar com o cadastro atualizado.

## Estrutura e limites

A migração 0023 cria duas tabelas com RLS, sem acesso direto para visitantes ou usuários autenticados, e o bucket privado product-review-submissions. Somente o servidor usa a chave de serviço. O painel continua exigindo JWT verificado, MFA e administrador ativo, com loja explícita.

O recebimento aceita uma imagem JPG/PNG/WebP de até 2 MB após otimização, valida conteúdo/dimensões e limita tentativas a cinco por origem de rede por hora e 500 por loja/hora. Não armazena o IP: usa um HMAC privado. Esses limites podem agrupar clientes que compartilham uma rede. E-mail e dados internos nunca entram na avaliação pública.

A imagem permanece no bucket privado mesmo depois de aprovada: a rota pública só entrega seus bytes enquanto a avaliação aprovada continuar visível no produto ativo. Remover ou ocultar a foto/comentário impede novas respostas, ressalvado o cache privado de até cinco minutos. Fotos pendentes são abertas no painel por um endereço assinado de dois minutos.

Produtos de outras lojas conservam seu formulário anterior. Preços, pagamentos, checkout e pedidos não participam desse fluxo. Não foram adicionadas bibliotecas, fontes ou imagens ao carregamento inicial.
