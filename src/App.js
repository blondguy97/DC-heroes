import "./App.css";
import { Component } from "react";
import CardList from "./components/CardList/CardList";
import Modal from "./components/Modal/Modal";
import Search from "./components/Search/Search";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      heroes: [],
      selectedHero: null,
      isModalOpen: false,
      term: "",
    };
  }

  onUpdateSearch = (someTerm) => {
    this.setState(function () {
      return {
        term: someTerm,
      };
    });
  };

  searchHero = (items, term) => {
    if (term.length === "") {
      return items;
    }


    return items.filter((item) => {
      return item.name.toLowerCase().includes(term.toLowerCase())
    })
  };

  componentDidMount() {
    fetch("./heroes.json")
      .then((response) => {
        return response.json();
      })
      .then((items) => {
        this.setState(() => {
          return {
            heroes: items,
          };
        });
      })
      .catch((error) => {
        return console.log(error);
      });
  }

  onCardClick = (hero) => {
    this.setState(() => {
      return {
        selectedHero: hero,
        isModalOpen: true,
      };
    });
  };

  closeModal = () => {
    this.setState(() => {
      return {
        isModalOpen: false,
      };
    });
  };

  render() {
    const visibleData = this.searchHero(this.state.heroes, this.state.term)
    return (
      <div className="app">
        <header className="app-header">
          <h1>Герои DC</h1>
          <p>Нажми на карточку героя чтобы узнать больше информации о нем!</p>
        </header>

        <Search value={this.state.value} onUpdateSearch={this.onUpdateSearch}></Search>
        {visibleData.length === 0 ? (
          <p className="app-no-character">Такого персонажа нет...</p>
        ) : (
          <CardList
            onCardClick={this.onCardClick}
            heroCards={visibleData}
          ></CardList>
        )}

        <Modal
          isOpen={this.state.isModalOpen}
          onClose={this.closeModal}
          hero={this.state.selectedHero}
        ></Modal>
      </div>
    );
  }
}

export default App;
