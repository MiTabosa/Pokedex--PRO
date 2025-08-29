const pokeApi = {};

function convertPokeApiDetailToPokemon(pokeDetail) {
    const pokemon = new Pokemon();
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;
    const types = pokeDetail.types.map(slot => slot.type.name);
    pokemon.types = types;
    pokemon.type = types[0];
    pokemon.photo = pokeDetail.sprites.other['official-artwork'].front_default;
    pokemon.stats = {
        hp: pokeDetail.stats[0].base_stat,
        attack: pokeDetail.stats[1].base_stat,
        defense: pokeDetail.stats[2].base_stat,
        speed: pokeDetail.stats[5].base_stat
    };
    return pokemon;
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then(res => res.json())
        .then(convertPokeApiDetailToPokemon);
}

pokeApi.getPokemons = (offset=0, limit=10) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
    return fetch(url)
        .then(res => res.json())
        .then(json => json.results)
        .then(pokemons => pokemons.map(pokeApi.getPokemonDetail))
        .then(promises => Promise.all(promises));
}
