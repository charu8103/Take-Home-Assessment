import React, { useState, useEffect } from "react";

function Tabs({ details }) {
  const [tab, setTab] = useState("types");
  const [typeData, setTypeData] = useState(null);

  useEffect(() => {
    if (details.types.length > 0) {
      fetch(details.types[0].type.url)
        .then(res => res.json())
        .then(data => setTypeData(data));
    }
  }, [details]);

  return (
    <div>
      <button onClick={() => setTab("types")}>Types</button>
      <button onClick={() => setTab("moves")}>Moves</button>
      <button onClick={() => setTab("extra")}>Extra</button>

      {tab === "types" && (
        <div>
          {details.types.map((t, i) => (
            <p key={i}>{t.type.name}</p>
          ))}
        </div>
      )}

      {tab === "moves" && (
        <div>
          {details.moves.slice(0, 5).map((m, i) => (
            <p key={i}>{m.move.name}</p>
          ))}
        </div>
      )}

      {tab === "extra" && typeData && (
        <div>
          <h4>Damage To</h4>
          {typeData.damage_relations.double_damage_to.map((d, i) => (
            <p key={i}>{d.name}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tabs;