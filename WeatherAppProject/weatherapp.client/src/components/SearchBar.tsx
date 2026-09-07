import React, {useState} from "react";
import "./SearchBar.css";

type Props = {
    search: (city: string) => void;
};

const SearchBar: React.FC<Props> = ({ search }) => {
    const [city, setCity] = useState("");

    const handleSearch = () => {
        if (!city.trim()) return;
        search(city);
    };

    return (
        <div className="search-container">
            <input type="text" placeholder="Search city" className="search-input"
                   value={city}
                   onChange={(e) => setCity(e.target.value)}
                   onKeyDown={(e) => {
                       if (e.key === "Enter")
                           handleSearch();
                   } }
            />
            <button className="search-button" onClick={handleSearch}>🔍</button>
      </div>
    );
};

export default SearchBar;