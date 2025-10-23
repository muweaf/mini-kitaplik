import React from "react";
import BookCard from "./BookCard";

function BookList({ books, favorites, onToggle }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>Aradığınız kriterlerde kitap bulunamadı.</p>
      ) : (
        books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            liked={favorites.some((f) => f.id === book.id)}
            onToggle={onToggle}
          />
        ))
      )}
    </div>
  );
}

export default BookList;
