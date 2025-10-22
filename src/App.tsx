import { useState } from "react";
import "./App.css";

import PokemonCard from "./components/PokemonCard";

const pokemonList = [
	{
		name: "bulbasaur",
		imgSrc:
			"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
	},
	{
		name: "mew",
	},
];

function App() {
	const [pokemonName, setPokemonName] = useState("bulbasaur");

	const selectedPokemon = pokemonList.find(
		(pokemon) => pokemon.name === pokemonName,
	);

	return (
		<div>
			<div>
				<button onClick={() => setPokemonName("bulbasaur")}>bulbasaur</button>
				<button onClick={() => setPokemonName("mew")}>mew</button>
			</div>

			{selectedPokemon && <PokemonCard pokemon={selectedPokemon} />}
		</div>
	);
}

export default App;
