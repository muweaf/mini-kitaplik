import React from "react";

function BookCard({ book, onToggle, liked }) {
  const btnText = liked ? "★ Favoriden Çıkar" : "☆ Favoriye Ekle";

  return (
    <div className="book-card">
      <h3>{book.name}</h3>
      <p>{book.writer} • {book.category}</p>
      <button onClick={() => onToggle(book)}>{btnText}</button>
    </div>
  );
}

export default BookCard;
