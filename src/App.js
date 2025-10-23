import React, { useState, useEffect } from "react";
import "./App.css";
import bookCollection from "./data";
import SearchBar from "./components/SearchBar";
import CategorySelect from "./components/CategorySelect";
import BookList from "./components/BookList";
import FavoritesPanel from "./components/FavoritesPanel";

function App() {
  const [searchTerm, setSearchTerm] = useState(localStorage.getItem("lastSearch") || "");
  const [filter, setFilter] = useState("Tümü");
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favBooks")) || []
  );

  const saveLocalData = (key, value) => localStorage.setItem(key, value);
  const saveFavorites = (favList) => localStorage.setItem("favBooks", JSON.stringify(favList));

  useEffect(() => {
    saveLocalData("lastSearch", searchTerm);
    saveFavorites(favorites);
  }, [searchTerm, favorites]);

  const handleFavorite = (book) => {
    const exists = favorites.some((fav) => fav.id === book.id);
    const updated = exists
      ? favorites.filter((f) => f.id !== book.id)
      : [...favorites, book];
    setFavorites(updated);
  };

  const handleFilter = () => {
    return bookCollection.filter((book) => {
      const matchesText =
        book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.writer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filter === "Tümü" || book.category === filter;
      return matchesText && matchesCategory;
    });
  };

  return (
    <div className="App">
      <h1>📚 Mini Kitaplık</h1>
      <div className="top-bar">
        <SearchBar term={searchTerm} onChange={setSearchTerm} />
        <CategorySelect selected={filter} onChange={setFilter} />
      </div>
      <div className="main">
        <BookList books={handleFilter()} favorites={favorites} onToggle={handleFavorite} />
        <FavoritesPanel favorites={favorites} onToggle={handleFavorite} />
      </div>
    </div>
  );
}

export default App;
