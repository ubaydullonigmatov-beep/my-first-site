import React, { useEffect, useState } from "react";
import axios from "axios";
import CardContainer from "../MovieCard/MovieCard";
import "./Section.css";

const Section = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.tvmaze.com/shows")
      .then((res) => {
        setMovies(res.data);
      })
      .catch((err) => {
        console.log("API error:", err);
      });
  }, []);

  return (
    <div>
      <div className="section-header">
  <span> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</span>

  <span> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</span>
</div>
    <div className="section-container">

      {movies.map((movie) => (
        <CardContainer key={movie.id} movie={movie} />
      ))}
    </div>
    </div>
  );
};

export default Section;