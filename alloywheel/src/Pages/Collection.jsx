import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form, Badge, Spinner } from 'react-bootstrap';
import { FaShoppingCart, FaEye, FaFilter } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Collection = () => {
  const { size } = useParams();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ brand: '', priceRange: '', category: '' });

  const sizeDisplay = size?.replace('-inch', '"');

  useEffect(() => {
    setLoading(true);
    axios.get(`${API_URL}/products`, { params: { size: sizeDisplay } })
      .then(res => setProducts(res.data?.data || []))
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false));
  }, [size]);

  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];

  const filtered = products.filter(p => {
    if (filters.brand && p.brand !== filters.brand) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (p.price < min || p.price > max) return false;
    }
    return true;
  });

  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold">{sizeDisplay} Alloy Wheels</h2>
          <p className="text-muted">{filtered.length} products found</p>
        </div>

        <Row className="g-4">
          {/* Filters Sidebar */}
          <Col md={3}>
            <Card className="border-0 shadow-sm" style={{ position: 'sticky', top: 80 }}>
              <Card.Body>
                <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <FaFilter className="text-danger" /> Filters
                </h6>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-medium">Brand</Form.Label>
                  <Form.Select size="sm" value={filters.brand} onChange={e => setFilters({ ...filters, brand: e.target.value })}>
                    <option value="">All Brands</option>
                    {brands.map(b => <option key={b}>{b}</option>)}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-medium">Price Range</Form.Label>
                  <Form.Select size="sm" value={filters.priceRange} onChange={e => setFilters({ ...filters, priceRange: e.target.value })}>
                    <option value="">All Prices</option>
                    <option value="0-15000">Under ₹15,000</option>
                    <option value="15000-30000">₹15k – ₹30k</option>
                    <option value="30000-60000">₹30k – ₹60k</option>
                    <option value="60000-200000">Above ₹60k</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-medium">Category</Form.Label>
                  <Form.Select size="sm" value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
                    <option value="">All Categories</option>
                    <option value="alloy">Alloy</option>
                    <option value="steel">Steel</option>
                    <option value="accessories">Accessories</option>
                  </Form.Select>
                </Form.Group>

                <Button variant="outline-secondary" size="sm" className="w-100"
                  onClick={() => setFilters({ brand: '', priceRange: '', category: '' })}>
                  Clear Filters
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Products Grid */}
          <Col md={9}>
            {loading ? (
              <div className="text-center py-5"><Spinner variant="danger" /></div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-muted fs-5">No products found for {sizeDisplay}</p>
                <small className="text-muted">Products are added by admin. Check back later.</small>
              </div>
            ) : (
              <Row className="g-4">
                {filtered.map(product => (
                  <Col key={product._id} xs={12} sm={6} lg={4}>
                    <Card className="h-100 border-0 shadow-sm hover-card">
                      <div style={{ height: 200, overflow: 'hidden', background: '#f8f9fa' }}
                        className="d-flex align-items-center justify-content-center">
                        <img src={product.images?.[0]?.url || '/onyx14.png'} alt={product.name}
                          style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                          onError={e => { e.target.src = '/onyx14.png'; }} />
                      </div>
                      <Card.Body className="d-flex flex-column">
                        <div className="mb-1">
                          <Badge bg="secondary" className="me-1 small">{product.size}</Badge>
                          {product.stock < 10 && product.stock > 0 && <Badge bg="warning" text="dark" className="small">Low Stock</Badge>}
                          {product.stock === 0 && <Badge bg="danger" className="small">Out of Stock</Badge>}
                        </div>
                        <Card.Title className="fs-6 fw-bold">{product.name}</Card.Title>
                        <p className="text-muted small mb-2">{product.brand}</p>
                        <div className="mt-auto">
                          <div className="d-flex align-items-center gap-2 mb-3">
                            <span className="fw-bold text-danger fs-5">₹{product.price?.toLocaleString()}</span>
                            {product.originalPrice > product.price && (
                              <span className="text-muted text-decoration-line-through small">₹{product.originalPrice?.toLocaleString()}</span>
                            )}
                          </div>
                          <div className="d-flex gap-2">
                            <Link to={`/product/${product._id}`} className="flex-grow-1">
                              <Button variant="outline-danger" size="sm" className="w-100"><FaEye className="me-1" />Details</Button>
                            </Link>
                            <Button variant="danger" size="sm" className="flex-grow-1"
                              disabled={product.stock === 0}
                              onClick={() => { addToCart(product, 1); toast.success('Added to cart!'); }}>
                              <FaShoppingCart className="me-1" />Add
                            </Button>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
      <style>{`.hover-card{transition:transform .2s,box-shadow .2s}.hover-card:hover{transform:translateY(-4px);box-shadow:0 8px 25px rgba(0,0,0,.12)!important}`}</style>
    </div>
  );
};

export default Collection;
