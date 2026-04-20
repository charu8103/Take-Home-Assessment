import React, { useEffect, useState } from "react";
import Tabs from "./Tabs";

function PokemonDetails({ selected }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    if (selected) {
      fetch(selected.url)
        .then(res => res.json())
        .then(data => setDetails(data));
    }
  }, [selected]);

  if (!selected) return <p>Select Pokemon</p>;
  if (!details) return <p>Loading...</p>;

  return (
    <div>
      <h2>{details.name}</h2>
      <p>Height: {details.height}</p>
      <p>Weight: {details.weight}</p>

      <Tabs details={details} />
    </div>
  );
}

export default PokemonDetails;