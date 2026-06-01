import "./App.css";
import { Component } from "react";
import CardList from "./components/CardList/CardList";
import Modal from "./components/Modal/Modal";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      heroes: [],
      selectedHero: null,
      isModalOpen: false,
    };
  }

  componentDidMount() {

    fetch("./heroes.json")
      .then((response) => {
        return response.json();
      })
      .then((items) => {
        this.setState(() => {
          return {
            loading: false,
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
    return (
      <div className="app">
        <header className="app-header">
          <h1>Герои DC</h1>
          <p>Нажми на карточку героя чтобы узнать больше информации о нем!</p>
        </header>
        {this.state.loading ? (
          <p className="app-loading">Идет загрузка...</p>
        ) : (
          <CardList
            onCardClick={this.onCardClick}
            heroCards={this.state.heroes}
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
