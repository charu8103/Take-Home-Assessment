import React, { useEffect, useState } from "react";
import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";

function App() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(res => res.json())
      .then(data => setList(data.results));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Pokemon App</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
        <PokemonList list={list} setSelected={setSelected} selected={selected} />
        <PokemonDetails selected={selected} />
      </div>
    </div>
  );
}

export default App;