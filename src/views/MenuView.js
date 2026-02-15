import React, { useState, useMemo } from 'react';

export const MenuView = ({ products, categories, onAdminClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory =
        selectedCategory === 'all' || p.categoryId === selectedCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch && p.isAvailable;
    });
  }, [products, selectedCategory, searchTerm]);

  return (
    <div className="container pb-5">

      {/* Header */}
      <header className="d-flex justify-content-between align-items-start py-4">
        <div>
          <h1 className="display-5 fw-bold">BistroFlow</h1>
          <p className="text-muted fst-italic">
            Chef&apos;s Table • Seasonal Ingredients • Artisanal Flavors
          </p>
        </div>
        <button className="btn btn-outline-secondary btn-sm" onClick={onAdminClick}>
          Staff Portal
        </button>
      </header>

      {/* Search */}
      <div className="position-relative mb-5">
        <input
          type="text"
          className="form-control form-control-lg ps-5"
          placeholder="What are you craving today?"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <svg
          width="24"
          height="24"
          className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Categories */}
      <div className="d-flex gap-2 overflow-auto pb-3 mb-4">
        <button
          className={`btn rounded-pill px-4 ${
            selectedCategory === 'all'
              ? 'btn-dark'
              : 'btn-outline-secondary'
          }`}
          onClick={() => setSelectedCategory('all')}
        >
          All Items
        </button>

        {categories.map(cat => (
          <button
            key={cat.id}
            className={`btn rounded-pill px-4 d-flex align-items-center gap-2 ${
              selectedCategory === cat.id
                ? 'btn-success'
                : 'btn-outline-secondary'
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="row g-4">
          {filteredProducts.map(product => (
            <div className="col-sm-6 col-lg-4" key={product.id}>
              <div className="card h-100 shadow-sm">

                {/* Image */}
                <div className="position-relative overflow-hidden" style={{ height: 260 }}>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-100 h-100 object-fit-cover"
                  />

                  {product.isFeatured && (
                    <span className="badge bg-success position-absolute top-0 start-0 m-3">
                      Chef&apos;s Choice
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <h5 className="fw-bold mb-0">{product.name}</h5>
                    <span className="fw-bold">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-muted small mb-3">
                    {product.description}
                  </p>

                  <span className="badge bg-secondary">
                    {categories.find(c => c.id === product.categoryId)?.name || 'Misc'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <div style={{ fontSize: 48 }}>🍽️</div>
          <h5 className="fw-bold mt-3">No dishes found</h5>
          <p className="text-muted">
            Try adjusting your filters or search terms.
          </p>
        </div>
      )}
    </div>
  );
};
