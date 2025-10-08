async function buscarPokemon() {
  const nombre = document.getElementById('search').value.toLowerCase().trim();
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('No encontrado');
    const data = await res.json();

    const html = `
      <h2>${data.name.toUpperCase()} (#${data.id})</h2>
      <img src="${data.sprites.front_default}" alt="${data.name}">
      <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(', ')}</p>
      <p><strong>Altura:</strong> ${data.height / 10} m</p>
      <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
    `;

    document.getElementById('pokemon-display').innerHTML = html;

  } catch (error) {
    document.getElementById('pokemon-display').innerHTML = `<p>Pokémon no encontrado.</p>`;
  }
}
