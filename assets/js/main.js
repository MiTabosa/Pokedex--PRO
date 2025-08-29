const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMoreButton');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');

const maxRecords = 151;
const limit = 10;
let offset = 0;

function convertPokemonToLi(pokemon){
    return `
    <li class="pokemon ${pokemon.type}" onclick="openModal(${pokemon.number})">
        <span class="number">#${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>
        <div class="detail">
            <ol class="types">
                ${pokemon.types.map(t=>`<li class="type ${t}" title="Tipo: ${t}">${t}</li>`).join('')}
            </ol>
            <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
    </li>`;
}

async function loadPokemonItens(offset, limit){
    const pokemons = await pokeApi.getPokemons(offset, limit);
    const newHtml = pokemons.map(convertPokemonToLi).join('');
    pokemonList.innerHTML += newHtml;

    document.querySelectorAll('.pokemon').forEach(item=>{
        item.style.opacity=0;
        setTimeout(()=>{ item.style.transition="opacity 0.5s"; item.style.opacity=1; },100);
    });
}

loadPokemonItens(offset, limit);

loadMoreButton.addEventListener('click', ()=>{
    offset+=limit;
    const nextRecords = offset+limit;
    if(nextRecords >= maxRecords){
        loadPokemonItens(offset, maxRecords-offset);
        loadMoreButton.remove();
    } else loadPokemonItens(offset, limit);
});

window.openModal = async function(id){
    const pokemon = await pokeApi.getPokemonDetail({url:`https://pokeapi.co/api/v2/pokemon/${id}`});
    const typesHtml = pokemon.types.map(t=>`<span class="type ${t}">${t}</span>`).join(' ');
    modalBody.innerHTML = `
        <span class="close" id="closeModal">&times;</span>
        <h2>${pokemon.name.toUpperCase()} (#${pokemon.number})</h2>
        <img src="${pokemon.photo}" alt="${pokemon.name}" />
        <div class="types">${typesHtml}</div>
        <div class="stats">
            <div>HP <div class="stat-bar"><div class="stat-fill" style="width:${pokemon.stats.hp}%"></div></div></div>
            <div>Ataque <div class="stat-bar"><div class="stat-fill" style="width:${pokemon.stats.attack}%"></div></div></div>
            <div>Defesa <div class="stat-bar"><div class="stat-fill" style="width:${pokemon.stats.defense}%"></div></div></div>
            <div>Velocidade <div class="stat-bar"><div class="stat-fill" style="width:${pokemon.stats.speed}%"></div></div></div>
        </div>
    `;
    const closeBtn = document.getElementById('closeModal');
    closeBtn.onclick = ()=> modal.style.display='none';
    modal.style.display='flex';
}

window.onclick = e => { if(e.target===modal) modal.style.display='none'; }
