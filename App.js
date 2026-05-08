function returnResponse(response) {
    return response.json()
}

function itemFor(item) {

    const listPokemon = document.getElementById("pokemon-list")

    const namePokemon = document.createElement("p")
    namePokemon.innerHTML = item.name

    const imagePokemon = document.createElement("img")
    imagePokemon.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${item.url.split("/")[6]}.png`

    const line = document.createElement("li")    
    
    line.appendChild(namePokemon)
    line.appendChild(imagePokemon)

    listPokemon.appendChild(line)


}


function jsonResponse(json) {
    json.results.forEach(itemFor)
}


function loadPokemonList() {

    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
        .then(returnResponse)
        .then(jsonResponse)

    console.log("alo")
}

loadPokemonList()