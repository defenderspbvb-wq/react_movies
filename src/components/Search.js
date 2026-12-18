import './Search.css';
import React from 'react';

class Search extends React.Component
{
    state =
    {
        search: "",
        type: "all",
        page: 1
    };

    handleKey = (event) =>
    {
        if (event.key === 'Enter')
        {
            this.setState({ page: 1 }, () =>
            {
                this.props.searchMovie(this.state.search, this.state.type, this.state.page);
            });
        }
    };

    handleFilter = (event) =>
    {
        const newType = event.target.dataset.type;
        this.setState({ type: newType, page: 1 }, () =>
        {
            this.props.searchMovie(this.state.search, this.state.type, this.state.page);
        });
    };

    prevPage = () =>
    {
        if (this.state.page > 1)
        {
            this.setState(
                (prevState) => ({ page: prevState.page - 1 }),
                () => this.props.searchMovie(this.state.search, this.state.type, this.state.page));
        }
    };

    nextPage = (totalPages) =>
    {
        if (this.state.page < totalPages)
        {
            this.setState(
                (prevState) => ({ page: prevState.page + 1 }),
                () => this.props.searchMovie(this.state.search, this.state.type, this.state.page));
        }
    };

    setPage = (number) =>
    {
        this.setState({ page: number }, () =>
        {
            this.props.searchMovie(this.state.search, this.state.type, this.state.page);
        });
    };

    render()
    {
        const itemsPerPage = 10;
        const totalPages = Math.ceil((this.props.totalItems || 0) / itemsPerPage);
        const numbers = [];

        for (let i = 1; i <= totalPages; i++)
        {
            numbers.push(i);
        }

        return (
            <>
                <div className="search">
                    <input
                        type="search"
                        placeholder="Поиск"
                        value={this.state.search}
                        onChange={(e) => this.setState({ search: e.target.value })}
                        onKeyUp={this.handleKey}
                    />
                </div>

                <div className="radio">
                    <label>
                        <input
                            type="radio"
                            name="category"
                            data-type="all"
                            checked={this.state.type === "all"}
                            onChange={this.handleFilter}
                        /> All
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="category"
                            data-type="movie"
                            checked={this.state.type === "movie"}
                            onChange={this.handleFilter}
                        /> Movies
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="category"
                            data-type="series"
                            checked={this.state.type === "series"}
                            onChange={this.handleFilter}
                        /> Series
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="category"
                            data-type="game"
                            checked={this.state.type === "game"}
                            onChange={this.handleFilter}
                        /> Games
                    </label>
                </div>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            className="btn"
                            onClick={this.prevPage}
                            disabled={this.state.page === 1}
                        >
                            Prev
                        </button>

                        <div className="pages">
                            {numbers.map((element) => (
                                <button
                                    className={element === this.state.page ? "btn current-page" : "btn"}
                                    key={element}
                                    onClick={() => this.setPage(element)}
                                >
                                    {element}
                                </button>
                            ))}
                        </div>

                        <button
                            className="btn"
                            onClick={() => this.nextPage(totalPages)}
                            disabled={this.state.page >= totalPages}
                        >
                            Next
                        </button>
                    </div>
                )}
            </>
        );
    }
}

export default Search;