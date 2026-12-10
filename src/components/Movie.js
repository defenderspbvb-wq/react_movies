import './Movie.css';

function Movie(props)
{
    return (
        <div className="card">
            <img src={props.Poster} />
            <h3>{ props.Year }</h3>
            <h3>{ props.Title }</h3>
        </div>
    )
}
export default Movie;