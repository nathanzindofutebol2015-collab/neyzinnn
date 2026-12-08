
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Método não permitido."
    });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    return res.status(500).json({
      error: "Supabase não configurado"
    });
  }

  try {
    const response = await fetch(
      `${url}/rest/v1/download_stock?select=remaining&id=eq.1`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`
        }
      }
    );

    if (!response.ok) {
      return res.status(500).json({
        error: "Erro ao consultar estoque."
      });
    }

    const data = await response.json();

    if (!data.length) {
      return res.status(404).json({
        error: "Estoque não encontrado."
      });
    }

    return res.status(200).json({
      remaining: data[0].remaining
    });
  } catch {
    return res.status(500).json({
      error: "Erro ao consultar estoque."
    });
  }
}
