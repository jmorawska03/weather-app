import React from "react";
import "./ForecastCardInfoBar.css";

type Forecast = {
    day: string;
    temperature: number;
    icon: string;
}

type Props = {
    cards: Forecast[];
};


const ForecastCardInfoBar: React.FC<Props> = ({cards}) =>  {
    if (!cards)
        return;

    return (
        <div className="forecast-container">
            {cards.map((card, i) => (
                <div key={i} className="card-container">
                    <p>{card.day}</p><br/>
                    <img src={`https://openweathermap.org/img/wn/${card.icon}@2x.png`} alt="weather icon"/><br/>
                    <p>{card.temperature}°C</p>
                </div>
            ))}
        </div>
    );
};

export default ForecastCardInfoBar;