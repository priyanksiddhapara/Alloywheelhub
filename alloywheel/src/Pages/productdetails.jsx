import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Spinner, Table } from 'react-bootstrap';
import { FaShoppingCart, FaArrowLeft, FaStar, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`${API_URL}/products/${id}`)
      .then(res => setProduct(res.data?.data))
      .catch(() => { toast.error('Product not found'); navigate(-1); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <Spinner variant="danger" />
    </div>
  );

  if (!product) return null;

  const inStock = product.isAvailable && product.stock > 0;

  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        <Button variant="link" className="text-muted text-decoration-none mb-4 p-0"
          onClick={() => navigate(-1)}>
          <FaArrowLeft className="me-2" />Back to Collection
        </Button>

        <Row className="g-4">
          {/* Image */}
          <Col md={5}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4 text-center" style={{ background: '#f8f9fa', borderRadius: 12 }}>
                <img
                  src={product.images?.[0]?.url || '/onyx14.png'}
                  alt={product.name}
                  className="img-fluid"
                  style={{ maxHeight: 380, objectFit: 'contain' }}
                  onError={e => { e.target.src = '/onyx14.png'; }}
                />
              </Card.Body>
            </Card>
          </Col>

          {/* Info */}
          <Col md={7}>
            <div className="mb-2">
              <Badge bg="secondary" className="me-2">{product.size}</Badge>
              <Badge bg={product.category === 'alloy' ? 'danger' : 'dark'}>{product.category}</Badge>
            </div>

            <h2 className="fw-bold mb-1">{product.name}</h2>
            <p className="text-muted mb-3">Brand: <strong>{product.brand}</strong></p>

            <div className="d-flex align-items-center gap-2 mb-3">
              {[1,2,3,4,5].map(s => <FaStar key={s} className={s <= Math.round(product.ratings || 4) ? 'text-warning' : 'text-muted'} />)}
              <small className="text-muted">({product.numReviews || 0} reviews)</small>
            </div>

            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="fw-bold text-danger" style={{ fontSize: 28 }}>₹{product.price?.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span className="text-muted text-decoration-line-through fs-5">₹{product.originalPrice?.toLocaleString()}</span>
              )}
              {product.originalPrice > product.price && (
                <Badge bg="success">{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</Badge>
              )}
            </div>

            <div className="mb-4">
              {inStock
                ? <span className="text-success fw-semibold"><FaCheckCircle className="me-1" />In Stock ({product.stock} available)</span>
                : <span className="text-danger fw-semibold">Out of Stock</span>}
            </div>

            <p className="text-muted mb-4">{product.description}</p>

            {/* Quantity */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="fw-medium">Quantity:</span>
              <div className="d-flex align-items-center gap-2 border rounded px-2 py-1">
                <Button variant="link" className="text-dark p-0 fw-bold" style={{ fontSize: 18 }}
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</Button>
                <span className="fw-bold px-2">{quantity}</span>
                <Button variant="link" className="text-dark p-0 fw-bold" style={{ fontSize: 18 }}
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</Button>
              </div>
            </div>

            <div className="d-flex gap-3">
              <Button variant="danger" size="lg" className="flex-grow-1 rounded-pill" disabled={!inStock}
                onClick={() => { addToCart(product, quantity); toast.success(`${product.name} added to cart!`); }}>
                <FaShoppingCart className="me-2" />Add to Cart
              </Button>
              <Link to="/cart">
                <Button variant="outline-danger" size="lg" className="rounded-pill px-4">View Cart</Button>
              </Link>
            </div>
          </Col>
        </Row>

        {/* Specifications */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <Card className="border-0 shadow-sm mt-4">
            <Card.Body>
              <h5 className="fw-bold mb-3">Specifications</h5>
              <Table bordered size="sm" className="mb-0">
                <tbody>
                  {[...Object.entries(product.specifications)].map(([key, val]) => (
                    <tr key={key}>
                      <td className="fw-medium text-muted" style={{ width: '30%' }}>{key}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                  <tr><td className="fw-medium text-muted">Size</td><td>{product.size}</td></tr>
                  <tr><td className="fw-medium text-muted">Category</td><td className="text-capitalize">{product.category}</td></tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
};

export default ProductDetails;
