import React from "react";

const FavoritesPanel = ({ favorites, onToggle }) => {
  return (
    <div className="favorites">
      <h2>Favoriler ({favorites.length})</h2>
      {favorites.length === 0 ? (
        <p>Henüz favori kitap eklenmedi.</p>
      ) : (
        favorites.map((f) => (
          <div key={f.id} className="fav-item">
            <span>{f.name}</span>
            <button onClick={() => onToggle(f)}>Kaldır</button>
          </div>
        ))
      )}
    </div>
  );
};

export default FavoritesPanel;
