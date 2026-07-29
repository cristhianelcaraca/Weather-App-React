import React, { useState } from "react";

export default function Search(props) {
  const [query, setQuery] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    if (query.trim() !== "") {
      props.onSearch(query);
    } else {
      alert("Enter a city");
    }
  }

  function updateQuery(event) {
    setQuery(event.target.value);
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        type="search"
        placeholder="Enter a city..."
        value={query}
        onChange={updateQuery}
      />

      <input type="submit" value="Search" />
    </form>
  );
}
