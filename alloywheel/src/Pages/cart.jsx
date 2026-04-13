import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { FaTrash, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount } = useCart();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  if (getCartCount() === 0) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-5">
        <div className="text-center">
          <FaShoppingBag size={80} className="text-muted mb-4" />
          <h3 className="fw-bold">Your Cart is Empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added any items yet.</p>
          <Link to="/collections/14-inch">
            <Button variant="danger" className="rounded-pill px-4">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        <div className="d-flex align-items-center gap-3 mb-4">
          <Link to="/collections/14-inch" className="text-muted text-decoration-none">
            <FaArrowLeft className="me-1" />Continue Shopping
          </Link>
          <h4 className="fw-bold mb-0 ms-auto">Shopping Cart</h4>
          <Badge bg="danger" pill>{getCartCount()} items</Badge>
        </div>

        <Row className="g-4">
          {/* Cart Items */}
          <Col lg={8}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Table responsive className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item._id} className="align-middle">
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={item.images?.[0]?.url || '/onyx14.png'}
                              alt={item.name}
                              style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 8 }}
                              onError={e => { e.target.src = '/onyx14.png'; }}
                            />
                            <div>
                              <div className="fw-semibold">{item.name}</div>
                              <small className="text-muted">{item.brand} · {item.size}</small>
                            </div>
                          </div>
                        </td>
                        <td className="fw-medium">₹{item.price?.toLocaleString()}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <Button variant="outline-secondary" size="sm" style={{ width: 30, height: 30, padding: 0 }}
                              onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</Button>
                            <span className="fw-bold" style={{ minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                            <Button variant="outline-secondary" size="sm" style={{ width: 30, height: 30, padding: 0 }}
                              onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</Button>
                          </div>
                        </td>
                        <td className="fw-bold text-danger">₹{(item.price * item.quantity).toLocaleString()}</td>
                        <td>
                          <Button variant="link" className="text-danger p-0"
                            onClick={() => { removeFromCart(item._id); toast.success('Removed from cart'); }}>
                            <FaTrash />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
              <Card.Footer className="bg-white border-top-0 pt-0 pb-3 px-3">
                <Button variant="outline-danger" size="sm"
                  onClick={() => { if (window.confirm('Clear entire cart?')) { clearCart(); toast.success('Cart cleared'); } }}>
                  Clear Cart
                </Button>
              </Card.Footer>
            </Card>
          </Col>

          {/* Order Summary */}
          <Col lg={4}>
            <Card className="border-0 shadow-sm sticky-top" style={{ top: 80 }}>
              <Card.Body>
                <h5 className="fw-bold mb-4">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal ({getCartCount()} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Tax (18% GST)</span>
                  <span>₹{Math.round(tax).toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Total</span>
                  <span className="fw-bold fs-5 text-danger">₹{Math.round(total).toLocaleString()}</span>
                </div>
                <Link to="/checkout">
                  <Button variant="danger" className="w-100 py-2 fw-semibold rounded-pill">
                    Proceed to Checkout
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Cart;
