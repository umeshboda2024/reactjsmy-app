import React from "react";
import CharacterCard from "./CharacterCard"; // ✅ make sure the path is correct

function App() {
  const characters = [
    {
      name: "Alien Googah",
      status: "Unknown",
      species: "Alien",
      image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
      location: "Earth (Replacement Dimension)",
      episode: "The Rickchurian Mortydate"
    },
    {
      name: "Varrix",
      status: "Alive",
      species: "Alien",
      image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
      location: "Earth (Replacement Dimension)",
      episode: "The ABC's of Beth"
    },
    {
      name: "Judge",
      status: "Dead",
      species: "Human",
      image: "https://rickandmortyapi.com/api/character/avatar/3.jpeg",
      location: "Earth (Replacement Dimension)",
      episode: "Edge of Tomorty: Rick, Die, Rickpeat"
    }
  ];

  return (
    <div>
      {characters.map((char, index) => (
        <CharacterCard
          key={index}
          name={char.name}
          status={char.status}
          species={char.species}
          image={char.image}
          location={char.location}
          episode={char.episode}
        />
      ))}
    </div>
  );
}

export default App;
