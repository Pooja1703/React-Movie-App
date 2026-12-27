
function GenreFilter(props) {
  return (
    <div className="filter-container">
      <h3>Filter by Genre</h3>

      <div className="genre-buttons">
        {props.genres.map((genre, index) => (
          <button
            key={index}
            onClick={() => console.log(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenreFilter;
