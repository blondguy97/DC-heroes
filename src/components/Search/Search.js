import { Component } from "react";
import "./Search.css";

class Search extends Component {


  onUpdSearch = (event) => {
    const termValue = event.target.value;
    this.setState(function () {
      return {
        term: termValue,
      };
    });

    this.props.onUpdateSearch(termValue)
  };

  render() {
    return (
      <div className="search">
        <h2 className="search__title">Поиск героя по прозвищу</h2>
        <input className="search__input"
          onInput={(event) => {
            this.onUpdSearch(event);
          }}
          value={this.props.value}
          placeholder="Поиск..."
          type="text"
        />
      </div> 
    );
  }
}

export default Search;
