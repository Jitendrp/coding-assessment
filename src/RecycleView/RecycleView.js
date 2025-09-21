import React, { useEffect, useState } from "react";

const RecycleView = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://gist.githubusercontent.com/peymano-wmt/32dcb892b06648910ddd40406e37fdab/raw/db25946fd77c5873b0303b858e861ce724e0dcd0/countries.json"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data); // order preserved
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading countries...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>🌍 Recycle View</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {countries.map((country, index) => (
            <tr key={country.code || index}>
              <td style={cellStyle}>
                {/* First row: name + region on left, code on right */}
                <div style={rowStyle}>
                  <span>
                    {country.name}, {country.region}
                  </span>
                  <span>{country.code}</span>
                </div>

                {/* Second row: capital */}
                <div style={capitalStyle}>{country.capital}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const cellStyle = {
  border: "1px solid #ccc",
  padding: "12px",
  background: "#fff",
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  fontWeight: "bold",
  marginBottom: "6px",
};

const capitalStyle = {
  color: "#555",
};

export default RecycleView;
