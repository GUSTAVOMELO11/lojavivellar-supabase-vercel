# Magnus Frete

A conexão fica em **Central de Integrações → Rastreamento de pedidos → Magnus Frete**. As credenciais são operacionais, por loja, e não entram em rascunhos ou publicações do tema.

A API oficial está documentada em https://magnusfrete.net/documentacao. O token fica em `store_magnus_settings`; as funções administrativas exigem administrador com MFA e a tabela mantém sua política restritiva `standalone_admin_mfa`. A leitura do painel retorna apenas a presença da credencial, nunca o token salvo. O endereço da API é salvo separado e não contém credenciais.

Pagamentos confirmados passam pelo envio compartilhado da loja. Apenas `status=pago` é elegível. Uma conexão nova guarda `activated_at`: pagamentos anteriores e registros sem uma data de confirmação não são enviados automaticamente. Salvar a mesma conexão conserva essa data; reativar ou trocar a credencial estabelece um novo início. Os comandos administrativos explícitos de envio manual continuam separados; abrir ou salvar a conexão nunca dispara o histórico.

O payload contém nome/e-mail, telefone/documento quando disponíveis, endereço de entrega, todos os itens e variantes, quantidades, preços em reais e total. Não inclui dados de cartão, código Pix, sessões ou credenciais de outras integrações. O código devolvido é salvo no envio local como `aguardando_postagem`; gerar um código não confirma postagem ou entrega física. Os avisos ao cliente dependem das automações da conta Magnus.

A API não é idempotente: `order_shipments.order_id` é único e arbitra confirmações concorrentes. Timeout, falha de rede, resposta incompleta, redirecionamento e resultados não documentados ficam pendentes de conferência, sem repetição automática. Falha de persistência depois da aceitação também não libera a trava. Redirecionamentos HTTP nunca são seguidos com o token ou os dados do cliente; erros externos não são copiados para logs.

O envio usa a extensão de duração da requisição (`waitUntil`) quando disponível, pelo mesmo mecanismo do Pix. Quando indisponível ou quando o registro da tarefa falha, aguarda-se a mesma tarefa. Não há promessa de fila externa, reenvio automático ou prazo fixo. Nada é acrescentado como SDK na vitrine.

**Verificar API** faz somente GET sem token nem dados de cliente. Uma resposta 405/400 confirma alcance, não a credencial. Verificado em 09/12/2026: a API rejeita um POST vazio com 422 antes de consultar o token, inclusive usando um controle deliberadamente inválido. Portanto, testes vazios não devem ser apresentados como validação de credencial. A validação completa ocorre com a aceitação de um pedido real pago; não se deve criar envio fictício ou disparar clientes para testar automaticamente.
