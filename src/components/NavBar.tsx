interface Pokemon {
	name: string;
	imgSrc?: string;
}

interface NavBarProps {
	setPokemonName: (name: string) => void;
	pokemonList: Pokemon[];
	selectedPokemonName: string;
}

const NavBar: React.FC<NavBarProps> = ({
	setPokemonName,
	pokemonList,
	selectedPokemonName,
}) => {
	if (selectedPokemonName === "pikachu") {
		alert("pika pikachu !!!");
	}

	return (
		<nav>
			{pokemonList.map((onePokemonFromTheList) => (
				<button
					key={onePokemonFromTheList.name}
					type="button"
					onClick={() => setPokemonName(onePokemonFromTheList.name)}
				>
					{onePokemonFromTheList.name}
				</button>
			))}
		</nav>
	);
};

export default NavBar;
