import './Main.css';
import React from 'react';
import MovieList from './MovieList';
import Preloader from './Preloader';
import Search from './Search';

class Main extends React.Component {
    state = {
        movies: [],
        totalItems: 0,
        loading: true
    };

    componentDidMount() {
        this.searchMovie('Terminator');
    }

    searchMovie = (str, type = 'all', page = 1) => {
        const query = str && str.trim() ? str.trim() : 'Terminator';
        this.setState({ loading: true });

        const url = new URL('https://omdbapi.com');
        url.searchParams.append('apikey', 'eb4abd77');
        url.searchParams.append('s', query);
        url.searchParams.append('page', page);

        if (type !== 'all') {
            url.searchParams.append('type', type);
        }

        fetch(url.toString())
            .then(response => response.json())
            .then(data => {
                this.setState({
                    movies: data.Search,
                    totalItems: data.totalResults,
                    loading: false
                });
            })
            .catch(() => {
                this.setState({
                    movies: null,
                    totalItems: 0,
                    loading: false
                });
            });
    };

    render() {
        return (
            <main>
                <Search
                    searchMovie={this.searchMovie}
                    totalItems={this.state.totalItems}
                />
                {this.state.loading ? (
                    <Preloader />
                ) : this.state.movies == null ? (
                    <h2>Ничего не найдено</h2>
                ) : (
                    <MovieList movies={this.state.movies} />
                )}
            </main>
        );
    }
}

export default Main;
