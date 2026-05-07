import React from "react";
import { Card, CardBody, CardTitle, CardImg, CardText } from "reactstrap";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <Card className="movie-card">
      <CardImg src={movie.image?.medium} alt={movie.name} />

      <CardBody>
        <CardTitle tag="h5">{movie.name}</CardTitle>
        <CardText dangerouslySetInnerHTML={{ __html: movie.summary }} />
      </CardBody>
    </Card>
  );
};

export default MovieCard;