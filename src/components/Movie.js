import './Movie.css';

function Movie(props) {
    return (
        <div className="card">
            <img
                src={props.Poster === 'N/A' ? 'https://placeholder.com' : props.Poster}
                alt={props.Title}
            />
            <h3>{props.Year}</h3>
            <h3>{props.Title}</h3>
        </div>
    );
}

export default Movie;
