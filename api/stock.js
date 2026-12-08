export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(500).json({
      error: "Supabase não configurado"
    });
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/download_stock?id=eq.1&select=remaining`,
      {
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();

    if (!data.length) {
      return res.status(404).json({ error: "Estoque não encontrado" });
    }

    return res.status(200).json({
      remaining: data[0].remaining
    });
  } catch (error) {
    return res.status(500).json({
      error: "Erro ao consultar estoque"
    });
  }
}
