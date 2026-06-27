import React from 'react';

function FilterSidebar({ search, setSearch, setCategory, setPage, onSearchSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    onSearchSubmit();
  };

  return (
    <aside className="sidebar">
      <h3>Filters</h3>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Search items..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
        <button type="submit">Search</button>
      </form>

      <div className="filter-group">
        <label>Category</label>
        <select onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All Items</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>
      </div>
    </aside>
  );
}

export default FilterSidebar;