export default async function handler(req, res) {
  const { name } = req.query;
  const apiKey = process.env.POKEMON_TCG_API_KEY;

  try {
    const response = await fetch(`https://api.pokemontcg.io/v2/cards?q=name:${name}`, {
      headers: { 'X-Api-Key': apiKey }
    });
    const json = await response.json();
    const card = json.data[0];

    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    res.status(200).json({
      name: card.name,
      imageUrl: card.images.small,
      price: card.cardmarket?.prices?.averageSellPrice || 'N/A'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch card data' });
  }
}