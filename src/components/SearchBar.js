import React from "react";

const SearchBar = ({ term, onChange }) => {
  const update = (e) => onChange(e.target.value);

  return (
    <input
      className="search"
      type="text"
      placeholder="Kitap başlığı veya yazar ara..."
      value={term}
      onChange={update}
    />
  );
};

export default SearchBar;
