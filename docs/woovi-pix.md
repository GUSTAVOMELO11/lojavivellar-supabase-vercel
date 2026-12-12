# Woovi — conexão direta para Pix

O servidor da loja chama diretamente a API oficial da Woovi. Não usa outro processador para criar ou consultar essas cobranças. A configuração aparece na área existente **Gateways de pagamento**; esse nome identifica o método de cobrança dentro do painel da própria loja.

## Configurar

1. Na Woovi, abra **API/Plugins → Nova API/Plugin**, selecione **API REST** e a conta que receberá os valores.
2. Deixe somente os escopos **CHARGE_POST**, **CHARGE_GET** e **CHARGE_GET_LIST**. A integração não realiza Pix de saída, transferência, saque ou administração de chaves Pix.
3. Salve e copie **Autorização (AppID)**, diferente de Client ID.
4. No painel da Vivellar, abra **Integrações → Gateways de pagamento → Adicionar gateway → Woovi**. Selecione Produção para pagamentos reais, preencha AppID e salve. A credencial fica privada no servidor e nunca é exibida novamente.
5. Use **Testar conexão**, uma consulta GET sem criar cobrança. A ativação exige teste recente da mesma versão da configuração.
6. Cadastre no painel da Woovi o webhook mostrado na configuração da loja, com evento **OPENPIX:CHARGE_COMPLETED**, ação de chamar API e ativo. A loja valida a assinatura RSA-SHA256 do corpo original e reconfirma o pagamento na API antes de atualizar o pedido.
7. Depois do teste, ative a Woovi para novos pagamentos Pix. Não é necessário publicar o tema. Os pedidos antigos continuam associados ao processador original.

O sandbox usa outra conta/AppID, criado em https://app.woovi-sandbox.com/. Produção usa https://api.woovi.com; teste usa https://api.woovi-sandbox.com. Mudar ambiente/credencial durante cobranças pendentes bloqueia a confirmação automática com uma configuração diferente; mantenha a configuração original até resolver essas transações.

## Comportamento

- POST /api/v1/charge?return_existing=true com correlationID estável por loja/pedido, valor total em centavos e validade nativa de 30 minutos. Desconto e frete já estão no total calculado pelo checkout.
- QR Code gerado localmente a partir do brCode retornado. Não carrega SDK, plugin, QR remoto ou script da Woovi na abertura da vitrine.
- GET /api/v1/charge/{id} com o AppID bruto em Authorization, sem Bearer. Confirma ID, valor, correlação e snapshot persistido antes de marcar pago. Reutiliza os eventos/claims de compra existentes.
- Trava persistente evita nova cobrança após resultado ambíguo, timeout ou falha ao salvar. return_existing também protege a referência na API. Uma recusa comprovada permite corrigir os dados e tentar novamente; respostas ambíguas exigem conciliação, sem emitir um novo Pix automaticamente.
- A assinatura do webhook usa chaves públicas do ambiente correto, buscadas no endpoint oficial com cache/rotação. Não depende de escopos de envio de dinheiro. O probe documentado de cadastro responde sem consultar ou alterar pedidos.
- Testar Pix reutiliza o módulo administrativo separado, sem criar pedido, venda ou evento de compra.

## Referências oficiais consultadas

- https://developers.woovi.com/docs/apis/api-getting-started
- https://developers.woovi.com/docs/charge/how-to-create-charge-using-api
- https://developers.woovi.com/docs/intro/test-environment
- https://developers.woovi.com/docs/webhook/seguranca/webhook-public-keys
- https://developers.woovi.com/docs/webhook/seguranca/webhook-signature-validation
- https://developers.woovi.com/docs/webhook/webhook-test
- OpenAPI oficial: https://api.woovi.com/api/openapi.json, lido pelo domínio oficial de compatibilidade https://api.openpix.com.br/api/openapi.json quando o primeiro domínio recusou a leitura no ambiente de desenvolvimento.
