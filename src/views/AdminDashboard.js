import React, { useState, useRef, useEffect } from 'react';

// Toast Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-danger' : 'bg-warning';
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : '⚠';

  return (
    <div
      className={`${bgColor} text-white px-4 py-3 rounded shadow d-flex align-items-center gap-2`}
      style={{ minWidth: 280 }}
    >
      <span className="fw-bold">{icon}</span>
      <span>{message}</span>
      <button
        className="btn-close btn-close-white ms-auto"
        onClick={onClose}
        style={{ fontSize: '0.7rem' }}
      />
    </div>
  );
};

// Delete Confirmation Modal
const DeleteModal = ({ isOpen, itemName, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,.5)', zIndex: 1060 }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-4 text-center">
          <div className="mb-3">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger bg-opacity-10"
              style={{ width: 64, height: 64 }}
            >
              <span style={{ fontSize: 32 }}>🗑️</span>
            </span>
          </div>
          <h5 className="fw-bold mb-2">Delete {itemName}?</h5>
          <p className="text-muted mb-4">
            This action cannot be undone. Are you sure you want to permanently delete this item?
          </p>
          <div className="d-flex gap-2">
            <button className="btn btn-secondary w-100" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-danger w-100" onClick={onConfirm}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminDashboard = ({
  products,
  categories,
  setProducts,
  setCategories,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState('PRODUCTS');
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Toast state
  const [toasts, setToasts] = useState([]);

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, type: '', id: '', name: '' });

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleDeleteProduct = (id) => {
    const product = products.find(p => p.id === id);
    setDeleteModal({ isOpen: true, type: 'product', id, name: product?.name || 'Product' });
  };

  const confirmDelete = () => {
    if (deleteModal.type === 'product') {
      setProducts(prev => prev.filter(p => p.id !== deleteModal.id));
      showToast(`"${deleteModal.name}" deleted successfully`, 'success');
    } else if (deleteModal.type === 'category') {
      setCategories(prev => prev.filter(c => c.id !== deleteModal.id));
      showToast(`"${deleteModal.name}" category deleted successfully`, 'success');
    }
    setDeleteModal({ isOpen: false, type: '', id: '', name: '' });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();

    const productToSave = {
      ...editingProduct,
      imageUrl: imagePreview || editingProduct.imageUrl || 'https://picsum.photos/seed/default/600/400',
    };

    const isEditing = !!editingProduct.id;

    if (isEditing) {
      setProducts(prev =>
        prev.map(p => (p.id === editingProduct.id ? productToSave : p))
      );
      showToast(`"${productToSave.name}" updated successfully`, 'success');
    } else {
      setProducts(prev => [
        ...prev,
        {
          ...productToSave,
          id: `p-${Date.now()}`,
          isAvailable: true,
        },
      ]);
      showToast(`"${productToSave.name}" added successfully`, 'success');
    }

    setEditingProduct(null);
    setImagePreview(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();

    const isEditing = !!editingCategory.id;

    if (isEditing) {
      setCategories(prev =>
        prev.map(c => (c.id === editingCategory.id ? editingCategory : c))
      );
      showToast(`"${editingCategory.name}" category updated successfully`, 'success');
    } else {
      setCategories(prev => [
        ...prev,
        {
          ...editingCategory,
          id: `cat-${Date.now()}`,
        },
      ]);
      showToast(`"${editingCategory.name}" category added successfully`, 'success');
    }

    setEditingCategory(null);
  };

  const handleDeleteCategory = (id) => {
    const hasProducts = products.some(p => p.categoryId === id);
    if (hasProducts) {
      showToast('Cannot delete category with products. Move or delete products first.', 'error');
      return;
    }
    const category = categories.find(c => c.id === id);
    setDeleteModal({ isOpen: true, type: 'category', id, name: category?.name || 'Category' });
  };

  return (
    <div className="d-flex vh-100 bg-light">

      {/* Sidebar */}
      <aside className="bg-white border-end d-flex flex-column" style={{ width: 260 }}>
        <div className="p-4">
          <h4 className="fw-bold">Dashboard</h4>
          <p className="text-muted text-uppercase small">Management Suite</p>
        </div>

        <nav className="flex-grow-1 px-3">
          <button
            className={`btn w-100 text-start mb-2 ${
              activeTab === 'PRODUCTS' ? 'btn-success' : 'btn-light'
            }`}
            onClick={() => setActiveTab('PRODUCTS')}
          >
            🍱 Products
          </button>

          <button
            className={`btn w-100 text-start ${
              activeTab === 'CATEGORIES' ? 'btn-success' : 'btn-light'
            }`}
            onClick={() => setActiveTab('CATEGORIES')}
          >
            📁 Categories
          </button>
        </nav>

        <div className="p-3 border-top">
          <button className="btn btn-outline-danger w-100" onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-grow-1 overflow-auto p-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">
              {activeTab === 'PRODUCTS' ? 'Menu Inventory' : 'Categories'}
            </h3>
            <p className="text-muted">
              Managing {activeTab === 'PRODUCTS' ? products.length : categories.length} items
            </p>
          </div>

          {activeTab === 'PRODUCTS' && (
            <button
              className="btn btn-success"
              onClick={() => {
                setImagePreview(null);
                setEditingProduct({
                  name: '',
                  price: 0,
                  description: '',
                  categoryId: categories[0]?.id || '',
                  imageUrl: '',
                });
              }}
            >
              + Add Product
            </button>
          )}

          {activeTab === 'CATEGORIES' && (
            <button
              className="btn btn-success"
              onClick={() =>
                setEditingCategory({
                  name: '',
                  icon: '🍽️',
                })
              }
            >
              + Add Category
            </button>
          )}
        </div>

        {/* PRODUCTS */}
        {activeTab === 'PRODUCTS' && (
          <div className="card">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={product.imageUrl}
                            width="48"
                            height="48"
                            className="rounded"
                            alt=""
                          />
                          <div>
                            <div className="fw-semibold">{product.name}</div>
                            <small className="text-muted">{product.description}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="badge bg-secondary">
                          {categories.find(c => c.id === product.categoryId)?.name}
                        </span>
                      </td>

                      <td>${product.price.toFixed(2)}</td>

                      <td>
                        <span
                          className={`badge ${
                            product.isAvailable ? 'bg-success' : 'bg-secondary'
                          }`}
                        >
                          {product.isAvailable ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>

                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-success me-2"
                          onClick={() => setEditingProduct(product)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {activeTab === 'CATEGORIES' && (
          <div className="row g-3">
            {categories.map(cat => (
              <div className="col-md-4" key={cat.id}>
                <div className="card p-3 d-flex flex-row align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-3">
                    <span style={{ fontSize: 32 }}>{cat.icon}</span>
                    <div>
                      <h6 className="fw-bold mb-0">{cat.name}</h6>
                      <small className="text-muted">
                        {products.filter(p => p.categoryId === cat.id).length} Products
                      </small>
                    </div>
                  </div>
                  <div>
                    <button
                      className="btn btn-sm btn-outline-success me-2"
                      onClick={() => setEditingCategory(cat)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteCategory(cat.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* MODAL */}
      {editingProduct && (
        <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content p-4">
              <h5 className="mb-3">
                {editingProduct.id ? 'Edit Dish' : 'Add New Dish'}
              </h5>

              <form onSubmit={handleSaveProduct}>
                <div className="row g-3">
                  {/* Image Upload */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">Product Image</label>
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="border rounded d-flex align-items-center justify-content-center bg-light"
                        style={{ width: 120, height: 120, overflow: 'hidden' }}
                      >
                        {(imagePreview || editingProduct.imageUrl) ? (
                          <img
                            src={imagePreview || editingProduct.imageUrl}
                            alt="Preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <span className="text-muted">No image</span>
                        )}
                      </div>
                      <div>
                        <input
                          type="file"
                          ref={fileInputRef}
                          className="d-none"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                        <button
                          type="button"
                          className="btn btn-outline-success btn-sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          Upload Image
                        </button>
                        <p className="text-muted small mt-1 mb-0">JPG, PNG, GIF up to 5MB</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Product Name</label>
                    <input
                      className="form-control"
                      placeholder="Product name"
                      value={editingProduct.name}
                      onChange={e =>
                        setEditingProduct({ ...editingProduct, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label fw-semibold">Price (USD)</label>
                    <div className="input-group">
                      <span className="input-group-text">$</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="form-control"
                        placeholder="0.00"
                        value={editingProduct.price}
                        onChange={e =>
                          setEditingProduct({ ...editingProduct, price: +e.target.value })
                        }
                        required
                      />
                      <span className="input-group-text">USD</span>
                    </div>
                  </div>

                  <div className="col-6">
                    <label className="form-label fw-semibold">Category</label>
                    <select
                      className="form-select"
                      value={editingProduct.categoryId}
                      onChange={e =>
                        setEditingProduct({
                          ...editingProduct,
                          categoryId: e.target.value,
                        })
                      }
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Description"
                      value={editingProduct.description}
                      onChange={e =>
                        setEditingProduct({
                          ...editingProduct,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2">
                  <button className="btn btn-success w-100" type="submit">
                    Save
                  </button>
                  <button
                    className="btn btn-secondary w-100"
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setImagePreview(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY MODAL */}
      {editingCategory && (
        <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h5 className="mb-3">
                {editingCategory.id ? 'Edit Category' : 'Add New Category'}
              </h5>

              <form onSubmit={handleSaveCategory}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Category Name</label>
                    <input
                      className="form-control"
                      placeholder="Category name"
                      value={editingCategory.name}
                      onChange={e =>
                        setEditingCategory({ ...editingCategory, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Icon (Emoji)</label>
                    <input
                      className="form-control"
                      placeholder="🍽️"
                      value={editingCategory.icon}
                      onChange={e =>
                        setEditingCategory({ ...editingCategory, icon: e.target.value })
                      }
                      required
                    />
                    <small className="text-muted">Enter an emoji for the category icon</small>
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2">
                  <button className="btn btn-success w-100" type="submit">
                    Save
                  </button>
                  <button
                    className="btn btn-secondary w-100"
                    type="button"
                    onClick={() => setEditingCategory(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      <DeleteModal
        isOpen={deleteModal.isOpen}
        itemName={deleteModal.name}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, type: '', id: '', name: '' })}
      />

      {/* TOAST CONTAINER */}
      <div
        className="position-fixed d-flex flex-column gap-2"
        style={{ top: 20, right: 20, zIndex: 1070 }}
      >
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
};
