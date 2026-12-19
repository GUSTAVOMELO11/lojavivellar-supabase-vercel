# Pix na Vivellar com IronPay e Getnet SEP

Os dois gateways usam a Central de Gateways da loja e funcionam apenas com Pix. A seleção de cartão permanece independente. Os dois checkouts compartilham o mesmo gateway Pix ativo. Cadastrar um gateway ou testar sua conexão preserva a seleção atual.

## Instalação

1. Revise e aplique as migrações `0025_ironpay_pix_gateway.sql` e `0026_getnet_pix_gateway.sql`, nessa ordem, no Supabase da Vivellar. Elas pressupõem a migração 0024. Preservam a lista de provedores anteriores e não incluem credenciais.
2. Publique a aplicação com o domínio HTTPS da loja. Configure `PUBLIC_SITE_URL` ou use o domínio de produção fornecido pela Vercel. Confira os endereços exibidos no painel de produção antes de cadastrar callbacks.
3. Em **Gateways de pagamento**, procure o nome, clique em **Conectar**, preencha apenas as credenciais dessa conta e salve. Use **Testar conexão**. O teste de conexão não emite Pix.
4. Valide o recebimento no ambiente apropriado antes de ativar. **Testar Pix** cria uma cobrança no ambiente selecionado, separada dos pedidos e do rastreamento de compras da loja. Em produção ela pode ser paga de verdade.
5. Para trocar o gateway, use **Ativar** com uma validação positiva das mesmas credenciais nas últimas 24 horas. Mantenha as credenciais originais enquanto houver cobranças pendentes. Uma mudança de configuração bloqueia a confirmação automática dos pedidos vinculados à versão anterior.

## Getnet

Use a aba **Single Entry Point (SEP)** e cadastre Client ID, Client Secret e Seller ID da mesma conta e ambiente. O teste de conexão verifica a emissão do token OAuth. Confirme com a Getnet se a conta está habilitada para o Pix de e-commerce, com chave Pix ativa e homologação de produção. Sandbox só pode ser usado no teste administrativo.

Em **Callback de pagamento Pix**, cole a URL copiada da tela da loja, incluindo o parâmetro `store_id`. Se a conta usar assinaturas de eventos, habilite `PIX_APPROVED_TRANSACTIONS` ou `APPROVED_TRANSACTIONS`. O caminho é `/api/public/webhooks/getnet`. A confirmação exige o registro autenticado `PIX_CONFIRM` aprovado, com identificadores, valor em centavos, moeda e identificador de ponta a ponta do Pix compatíveis. O UUID do pedido é a chave de idempotência.

[Pix SEP](https://docs.globalgetnet.com/pt/BR/products/online-payments/regional-api?doc=pix-payment) · [Autenticação](https://docs.globalgetnet.com/pt/BR/products/online-payments/regional-api?doc=first-step-authentication) · [Webhooks](https://docs.globalgetnet.com/pt/BR/products/online-payments/regional-api?doc=webhooks-reference)

## IronPay

Cadastre o token da API, o hash do produto e o hash da oferta. A configuração usa um único produto e uma única oferta IronPay para os pedidos da loja. A cobrança agrega o carrinho pelo total do pedido com descontos e frete. Confirme que a conta e a oferta aceitam os valores e produtos comercializados. O teste de conexão consulta o produto e verifica a oferta se a API listar as ofertas. A API documentada não oferece um ambiente separado de testes.

O servidor envia o endereço de notificação no campo `postback_url` da transação. O caminho é `/api/public/webhooks/ironpay`. A confirmação consulta a transação pelo hash. A janela exibida pela loja é de até 30 minutos. A validade bancária da IronPay pode ser maior, pois a API especifica a expiração em dias.

[Documentação da IronPay](https://docs.ironpayapp.com.br/)

## Operação

Os avisos recebidos servem para iniciar a consulta autenticada. A loja também consulta o gateway durante o acompanhamento do pedido. Em caso de falha ambígua na geração, confira primeiro o pedido e a cobrança no provedor. O sistema bloqueia uma segunda emissão automática. Evite registrar URLs autenticadas, dados de pagamento ou segredos nos logs. Gere uma nova credencial se algum segredo tiver sido compartilhado fora do painel.
