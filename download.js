const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido.' });
  const { visitorId } = req.body || {};
  if (typeof visitorId !== 'string' || !UUID.test(visitorId)) {
    return res.status(400).json({ error: 'Identificador de visitante inválido.' });
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return res.status(500).json({ error: 'Configuração do download incompleta.' });
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  try {
    // O APK permanece no GitHub Releases. O servidor reserva uma unidade
    // antes de devolver o endereço público do arquivo.
    const claim = await fetch(`${url}/rest/v1/rpc/claim_download`, {
      method: 'POST', headers, body: JSON.stringify({ p_visitor_id: visitorId })
    });
    if (!claim.ok) throw new Error('Não foi possível reservar uma unidade do estoque.');
    const result = await claim.json();
    const row = Array.isArray(result) ? result[0] : result;
    if (!row || row.allowed !== true) {
      return res.status(409).json({ error: 'Estoque esgotado ou esta unidade já foi utilizada neste navegador.' });
    }
    return res.status(200).json({
      url: 'https://github.com/nathanzindofutebol2015-collab/neyzinnn/releases/download/v1.0.0/DingDong_Menu.apk',
      remaining: row.remaining
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao liberar o download.' });
  }
}
