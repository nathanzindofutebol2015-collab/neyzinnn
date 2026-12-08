DING DONG — ESTOQUE DE DOWNLOADS (VERCEL + SUPABASE)

IMPORTANTE
- O projeto agora usa /api/stock e /api/download (funções serverless do Vercel).
- A chave secreta do Supabase deve ficar SOMENTE nas variáveis de ambiente do Vercel.
- Como uma chave secreta foi compartilhada no chat, revogue-a e gere uma nova antes de publicar.
- Este fluxo limita a 50 reservas, com uma reserva por identificador salvo no navegador. Isso não prova a identidade de 50 pessoas: alguém pode usar outro navegador/dispositivo ou limpar os dados. Para garantir uma pessoa por vaga, será necessário exigir login/verificação.
- Remova o APK do GitHub Releases público depois de colocá-lo no bucket privado; enquanto o link antigo existir, ele contorna o contador.

1) SUPABASE STORAGE
- Abra Storage no projeto Supabase.
- Crie um bucket chamado: downloads
- Deixe o bucket PRIVATE (não público).
- Envie o APK com o nome exato: DingDong_Menu.apk

2) SQL
- O SQL anterior criou download_stock e claim_download.
- A função claim_download(p_visitor_id uuid) deve estar publicada. Execute também o arquivo supabase/ajuste-permissoes.sql no SQL Editor para liberar a chamada do servidor.
- O servidor usa a chave secreta do Supabase, nunca a chave no navegador.

3) VERCEL — ENVIRONMENT VARIABLES
Configure estas variáveis no projeto Vercel:
SUPABASE_URL = https://csjjafzzoqehzpcrtgwz.supabase.co
SUPABASE_SECRET_KEY = <NOVA CHAVE SECRETA DO SUPABASE>
Depois faça um novo Deploy.

4) GITHUB
- Envie index.html, api/stock.js, api/download.js e as duas imagens para o repositório conectado ao Vercel.
- Preserve a estrutura: a pasta api deve ficar na raiz do projeto, ao lado de index.html.
- Não publique a chave secreta em arquivos, commits, HTML ou JavaScript do navegador.

5) TESTE
- Abra o site publicado.
- O estoque deve mostrar 50 de 50 unidades disponíveis.
- Faça um teste de download. O contador deve cair para 49.
- No mesmo navegador, uma segunda tentativa deve informar que a unidade já foi utilizada.
- Teste em janela anônima apenas depois de confirmar que o arquivo privado está funcionando.
