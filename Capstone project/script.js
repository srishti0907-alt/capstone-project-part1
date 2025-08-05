const pokedex = document.getElementById('pokedex');
const searchInput = document.getElementById('search');

const fetchPokemon = async () => {
  const promises = [];
  for (let i = 1; i <= 50; i++) {
    const url = `https://pokeapi.co/api/v2/pokemon/${i}`;
    promises.push(fetch(url).then(res => res.json()));
  }

  const results = await Promise.all(promises);
  displayPokemon(results);
};

const displayPokemon = (pokemonList) => {
  const html = pokemonList.map(pokemon => `
    <div class="pokemon">
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
      <h3>${pokemon.name}</h3>
      <p>ID: ${pokemon.id}</p>
      <p>Type: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    </div>
  `).join('');

  pokedex.innerHTML = html;
};

searchInput.addEventListener('input', async (e) => {
  const query = e.target.value.toLowerCase();
  const allPokemon = Array.from(pokedex.children);
  allPokemon.forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = name.includes(query) ? '' : 'none';
  });
});

fetchPokemon();