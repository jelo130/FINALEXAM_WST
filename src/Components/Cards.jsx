
import React from "react";
import "./Cards.css";

const Cards = ({ narutoData, dragonballData, onePieceData }) => {
  return (
    <div className="cards-container">

     
      {narutoData?.map((character, index) => (
  <div className="card" key={character.id || index}>

    <img
      src={character.images?.[0] || character.image}
      alt={character.name}
    />

    <h2>{character.name}</h2>

  </div>
))}
      {dragonballData?.map((character, index) => (
        <div className="card" key={character.id || index}>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>{character.ki}</p>
        </div>
      ))}

     
       
{onePieceData?.map((character, index) => (
  <div className="card" key={character.id || index}>
    <img
      src={character.image_url}
      alt={character.name?.en || character.name || "One Piece character"}
    />

    <h2>
      {character.name?.en ||
       character.name?.romaji ||
       character.name?.jp ||
       character.name ||
       "Unknown"}
    </h2>

    <p>{character.status}</p>
  </div>
))}


    </div>
  );
};

export default Cards;
