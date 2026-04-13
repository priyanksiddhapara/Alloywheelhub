import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaEye, FaTruck, FaShieldAlt, FaUndo, FaTrophy } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const SIZES = [
  { size: 12, img: '/onyx14.png' },
  { size: 14, img: '/onyx14.png' },
  { size: 16, img: '/onyx16.png' },
  { size: 18, img: '/onyx18.png' },
  { size: 20, img: '/onyx20.png' },
];

const FEATURES = [
  { icon: <FaTrophy size={32} className="text-danger" />, title: 'Premium Quality', desc: 'TUV certified wheels meeting international standards' },
  { icon: <FaTruck size={32} className="text-danger" />, title: 'Free Shipping', desc: 'Free shipping on orders above ₹50,000' },
  { icon: <FaShieldAlt size={32} className="text-danger" />, title: 'Secure Payment', desc: '100% secure payment processing' },
  { icon: <FaUndo size={32} className="text-danger" />, title: 'Easy Returns', desc: '30-day return policy on all products' },
];

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/products?limit=8`)
      .then(res => setProducts(res.data?.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #111 0%, #2d2d2d 100%)', padding: '80px 0' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-white mb-4 mb-md-0">
              <Badge bg="danger" className="mb-3 px-3 py-2">New Collection 2024</Badge>
              <h1 className="display-4 fw-bold mb-3">Premium Alloy Wheels</h1>
              <p className="lead text-secondary mb-4">Upgrade your ride with our premium collection of alloy wheels. Style meets performance.</p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/collections/14-inch">
                  <Button variant="danger" size="lg" className="rounded-pill px-4">Shop Now</Button>
                </Link>
                <Link to="/collections/18-inch">
                  <Button variant="outline-light" size="lg" className="rounded-pill px-4">View All</Button>
                </Link>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <img src="/diamond14.png" alt="Alloy Wheel" style={{ maxHeight: 320, filter: 'drop-shadow(0 0 40px rgba(220,38,38,0.4))' }} className="img-fluid" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Shop by Size */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-2">Shop by Size</h2>
          <p className="text-center text-muted mb-5">Find the perfect fit for your vehicle</p>
          <Row className="g-4 justify-content-center">
            {SIZES.map(({ size, img }) => (
              <Col key={size} xs={6} sm={4} md={2} className="text-center">
                <Link to={`/collections/${size}-inch`} className="text-decoration-none">
                  <Card className="border-0 shadow-sm h-100 hover-card">
                    <Card.Body className="p-3">
                      <img src={img} alt={`${size} inch`} className="img-fluid mb-2" style={{ height: 90, objectFit: 'contain' }}
                        onError={e => { e.target.src = '/onyx14.png'; }} />
                      <div className="fw-bold text-dark">{size}" Wheels</div>
                      <small className="text-danger">View →</small>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-2">Featured Wheels</h2>
          <p className="text-center text-muted mb-5">Handpicked premium alloy wheels</p>
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-danger" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No products yet. Add products from the admin panel.</p>
              <Link to="/admin/login"><Button variant="outline-danger">Go to Admin</Button></Link>
            </div>
          ) : (
            <Row className="g-4">
              {products.map(product => (
                <Col key={product._id} xs={12} sm={6} md={4} lg={3}>
                  <Card className="h-100 border-0 shadow-sm hover-card">
                    <div style={{ height: 220, overflow: 'hidden', background: '#f8f9fa' }} className="d-flex align-items-center justify-content-center">
                      <img
                        src={product.images?.[0]?.url || '/onyx14.png'}
                        alt={product.name}
                        style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                        onError={e => { e.target.src = '/onyx14.png'; }}
                      />
                    </div>
                    <Card.Body className="d-flex flex-column">
                      <div className="mb-1">
                        <Badge bg="secondary" className="me-1 small">{product.size}</Badge>
                        <Badge bg="light" text="dark" className="small">{product.brand}</Badge>
                      </div>
                      <Card.Title className="fs-6 fw-bold">{product.name}</Card.Title>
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
                            onClick={() => { addToCart(product, 1); toast.success('Added to cart!'); }}
                            disabled={!product.isAvailable || product.stock === 0}>
                            <FaShoppingCart className="me-1" />Cart
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* Features */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="g-4">
            {FEATURES.map((f, i) => (
              <Col key={i} xs={12} sm={6} md={3}>
                <Card className="border-0 shadow-sm text-center h-100 p-3">
                  <Card.Body>
                    <div className="mb-3">{f.icon}</div>
                    <h5 className="fw-bold">{f.title}</h5>
                    <p className="text-muted small mb-0">{f.desc}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Newsletter */}
      <section style={{ background: 'linear-gradient(135deg, #111 0%, #2d2d2d 100%)' }} className="py-5 text-white text-center">
        <Container>
          <h2 className="fw-bold mb-2">Stay Updated</h2>
          <p className="text-secondary mb-4">Get the latest updates on new products and exclusive offers</p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <input type="email" placeholder="Enter your email" className="form-control rounded-pill" style={{ maxWidth: 320 }} />
            <Button variant="danger" className="rounded-pill px-4">Subscribe</Button>
          </div>
        </Container>
      </section>

      <style>{`
        .hover-card { transition: transform 0.2s, box-shadow 0.2s; }
        .hover-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important; }
      `}</style>
    </>
  );
};

export default Home;
