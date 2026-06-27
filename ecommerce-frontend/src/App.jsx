import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Calls your Node.js/Express backend running on port 5000
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/products`, {
        params: { search, category, page, limit: 6 }
      });
      setProducts(response.data.data);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching data from API:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, page]);

  return (
    <div className="app-container">
      <header>
        <h1>🛍️ Scalable Catalog</h1>
      </header>
      
      <div className="main-layout">
        <FilterSidebar 
          search={search} 
          setSearch={setSearch} 
          setCategory={setCategory} 
          setPage={setPage}
          onSearchSubmit={fetchProducts}
        />
        
        <main className="content-area">
          <div className="product-grid">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            <span>Page {page} of {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;