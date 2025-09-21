import "./App.css";
import { useEffect, useState } from "react";



function App() {
  const [countries, setCountries] = useState([]);
  const url =
    "https://gist.githubusercontent.com/peymano-wmt/32dcb892b06648910ddd40406e37fdab/raw/db25946fd77c5873b0303b858e861ce724e0dcd0/countries.json";
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      })
      .catch((error) => {
        console.log("Error Fetching countries", error);
      });
  }, []);
  return (
    <div className="App">
      <h2>countries List</h2>
      <ul>
        {countries.map((country) => (
          <li
            key={country.code}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <div>
              <strong>{country.name}</strong> ({country.code}) <br />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
