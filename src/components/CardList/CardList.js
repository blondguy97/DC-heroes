import { Component } from "react";
import "./CardList.css";
import Card from "../Card/Card";

class CardList extends Component {
  render() {
    const cards = this.props.heroCards.map((card) => {
      return (
        <Card
          key={card.id}
          photo={card.photo}
          name={card.name}
          onCardClick={() => {
            this.props.onCardClick(card);
          }}
          powers={card.powers}
        ></Card>
      );
    });

    return <div className="card-list">{cards}</div>;
  }
}

export default CardList;
