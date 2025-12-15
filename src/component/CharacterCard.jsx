import React from "react";

function CharacterCard(props) {
  return (
    <div style={{
      display: "flex",
      background: "#2b2d42",
      color: "white",
      borderRadius: "10px",
      margin: "10px",
      padding: "10px",
      width: "500px"
    }}>
      <img src={props.image} alt={props.name} style={{width: "150px", borderRadius: "10px"}} />
      <div style={{marginLeft: "15px"}}>
        <h2>{props.name}</h2>
        <p>
          <span style={{ color: props.status === "Alive" ? "lightgreen" : props.status === "Dead" ? "red" : "gray" }}>
            ●
          </span>{" "}
          {props.status} - {props.species}
        </p>
        <p><strong>Last known location:</strong> {props.location}</p>
        <p><strong>First seen in:</strong> {props.episode}</p>
      </div>
    </div>
  );
}

export default CharacterCard;
