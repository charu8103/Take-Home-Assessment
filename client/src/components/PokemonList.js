import React from "react";

function PokemonList({ list, setSelected, selected }) {
  return (
    <div>
      <h3>List</h3>

      {list.map((item, i) => (
        <p
          key={i}
          onClick={() => setSelected(item)}
          style={{
            cursor: "pointer",
            backgroundColor:
              selected && selected.name === item.name ? "green" : "white",
            color:
              selected && selected.name === item.name ? "white" : "black"
          }}
        >
          {item.name}
        </p>
      ))}
    </div>
  );
}

export default PokemonList;