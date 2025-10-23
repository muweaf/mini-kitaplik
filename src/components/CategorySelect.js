import React from "react";

function CategorySelect({ selected, onChange }) {
  const categories = ["Tümü", "Web", "CS", "Tasarım"];

  return (
    <select
      className="category"
      value={selected}
      onChange={(e) => onChange(e.target.value)}
    >
      {categories.map((c) => (
        <option key={c}>{c}</option>
      ))}
    </select>
  );
}

export default CategorySelect;
