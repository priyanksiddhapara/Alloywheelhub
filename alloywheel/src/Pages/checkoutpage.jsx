import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container, Row, Col, Card, Form, Button, Badge,
  Spinner, Alert, InputGroup
} from 'react-bootstrap';
import { FaArrowLeft, FaCheckCircle, FaShoppingBag, FaMapMarkerAlt, FaCreditCard } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EMPTY_ADDRESS = {
  street: '', city: '', state: '', zipCode: '', country: 'India', phone: ''
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { getUserToken } = useAuth();

  const [step, setStep] = useState(1); // 1=address, 2=payment, 3=success
  const [address, setAddress] = useState(EMPTY_ADDRESS);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [errors, setErrors] = useState({});

  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + tax + shipping;

  const validate = () => {
    const e = {};
    if (!address.street.trim()) e.street = 'Street is required';
    if (!address.city.trim()) e.city = 'City is required';
    if (!address.state.trim()) e.state = 'State is required';
    if (!address.zipCode.trim()) e.zipCode = 'ZIP code is required';
    if (!address.phone.trim()) e.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(address.phone)) e.phone = 'Enter valid 10-digit phone';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAddressChange = (e) => {
    setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const token = getUserToken();
      const orderData = {
        orderItems: cart.map(item => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.images?.[0]?.url || '',
          size: item.size,
        })),
        shippingAddress: address,
        paymentMethod,
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: shipping,
        totalPrice: total,
      };

      const res = await axios.post(`${API_URL}/orders`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setOrderId(res.data.data?._id);
      clearCart();
      setStep(3);
      toast.success('Order placed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <FaShoppingBag size={70} className="text-muted mb-3" />
          <h4 className="fw-bold">Your cart is empty</h4>
          <Link to="/collections/14-inch">
            <Button variant="danger" className="rounded-pill mt-3 px-4">Shop Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Step 3 — Success
  if (step === 3) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-5">
        <Card className="border-0 shadow text-center p-5" style={{ maxWidth: 480 }}>
          <FaCheckCircle size={70} className="text-success mb-3 mx-auto" />
          <h3 className="fw-bold mb-2">Order Placed!</h3>
          <p className="text-muted mb-1">Thank you for your purchase.</p>
          {orderId && <p className="text-muted small mb-4">Order ID: <strong>#{orderId.slice(-8).toUpperCase()}</strong></p>}
          <div className="d-flex gap-3 justify-content-center">
            <Link to="/"><Button variant="danger" className="rounded-pill px-4">Continue Shopping</Button></Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        {/* Back */}
        <Link to="/cart" className="text-muted text-decoration-none d-inline-flex align-items-center gap-2 mb-4">
          <FaArrowLeft /> Back to Cart
        </Link>

        {/* Steps */}
        <div className="d-flex align-items-center gap-2 mb-4">
          {[{ n: 1, label: 'Shipping' }, { n: 2, label: 'Payment' }].map(({ n, label }) => (
            <React.Fragment key={n}>
              <div className="d-flex align-items-center gap-2">
                <div className={`rounded-circle d-flex align-items-center justify-content-center fw-bold`}
                  style={{ width: 32, height: 32, background: step >= n ? '#dc3545' : '#dee2e6', color: step >= n ? '#fff' : '#6c757d', fontSize: 14 }}>
                  {n}
                </div>
                <span className={`small fw-medium ${step >= n ? 'text-danger' : 'text-muted'}`}>{label}</span>
              </div>
              {n < 2 && <div style={{ flex: 1, height: 2, background: step > n ? '#dc3545' : '#dee2e6' }} />}
            </React.Fragment>
          ))}
        </div>

        <Row className="g-4">
          {/* Left — Form */}
          <Col lg={7}>
            {/* Step 1 — Shipping Address */}
            {step === 1 && (
              <Card className="border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                    <FaMapMarkerAlt className="text-danger" /> Shipping Address
                  </h5>
                  <Row className="g-3">
                    <Col md={12}>
                      <Form.Label className="small fw-medium">Street Address *</Form.Label>
                      <Form.Control name="street" value={address.street} onChange={handleAddressChange}
                        placeholder="House no, Street, Area" isInvalid={!!errors.street} />
                      <Form.Control.Feedback type="invalid">{errors.street}</Form.Control.Feedback>
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small fw-medium">City *</Form.Label>
                      <Form.Control name="city" value={address.city} onChange={handleAddressChange}
                        placeholder="City" isInvalid={!!errors.city} />
                      <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback>
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small fw-medium">State *</Form.Label>
                      <Form.Control name="state" value={address.state} onChange={handleAddressChange}
                        placeholder="State" isInvalid={!!errors.state} />
                      <Form.Control.Feedback type="invalid">{errors.state}</Form.Control.Feedback>
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small fw-medium">ZIP Code *</Form.Label>
                      <Form.Control name="zipCode" value={address.zipCode} onChange={handleAddressChange}
                        placeholder="PIN Code" isInvalid={!!errors.zipCode} />
                      <Form.Control.Feedback type="invalid">{errors.zipCode}</Form.Control.Feedback>
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small fw-medium">Country</Form.Label>
                      <Form.Control name="country" value={address.country} onChange={handleAddressChange} />
                    </Col>
                    <Col md={12}>
                      <Form.Label className="small fw-medium">Phone Number *</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>+91</InputGroup.Text>
                        <Form.Control name="phone" value={address.phone} onChange={handleAddressChange}
                          placeholder="10-digit mobile number" isInvalid={!!errors.phone} maxLength={10} />
                        <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                      </InputGroup>
                    </Col>
                  </Row>
                  <Button variant="danger" className="w-100 mt-4 py-2 rounded-pill fw-semibold"
                    onClick={() => { if (validate()) setStep(2); }}>
                    Continue to Payment →
                  </Button>
                </Card.Body>
              </Card>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <Card className="border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                    <FaCreditCard className="text-danger" /> Payment Method
                  </h5>

                  {[
                    { value: 'COD', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                    { value: 'UPI', label: 'UPI Payment', desc: 'Pay via GPay, PhonePe, Paytm' },
                    { value: 'Card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                  ].map(opt => (
                    <div key={opt.value}
                      onClick={() => setPaymentMethod(opt.value)}
                      className={`border rounded-3 p-3 mb-3 cursor-pointer d-flex align-items-center gap-3 ${paymentMethod === opt.value ? 'border-danger bg-danger bg-opacity-10' : ''}`}
                      style={{ cursor: 'pointer' }}>
                      <Form.Check type="radio" checked={paymentMethod === opt.value} onChange={() => setPaymentMethod(opt.value)} />
                      <div>
                        <div className="fw-semibold">{opt.label}</div>
                        <small className="text-muted">{opt.desc}</small>
                      </div>
                    </div>
                  ))}

                  {/* Shipping address summary */}
                  <Alert variant="light" className="border mt-3 small">
                    <strong>Delivering to:</strong> {address.street}, {address.city}, {address.state} - {address.zipCode}
                    <Button variant="link" size="sm" className="text-danger p-0 ms-2" onClick={() => setStep(1)}>Edit</Button>
                  </Alert>

                  <div className="d-flex gap-3 mt-3">
                    <Button variant="outline-secondary" className="rounded-pill px-4" onClick={() => setStep(1)}>← Back</Button>
                    <Button variant="danger" className="flex-grow-1 py-2 rounded-pill fw-semibold"
                      onClick={handlePlaceOrder} disabled={placing}>
                      {placing ? <><Spinner size="sm" className="me-2" />Placing Order...</> : `Place Order — ₹${total.toLocaleString()}`}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>

          {/* Right — Order Summary */}
          <Col lg={5}>
            <Card className="border-0 shadow-sm" style={{ position: 'sticky', top: 80 }}>
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-3">Order Summary</h5>
                <div style={{ maxHeight: 260, overflowY: 'auto' }} className="mb-3">
                  {cart.map(item => (
                    <div key={item._id} className="d-flex align-items-center gap-3 mb-3">
                      <img src={item.images?.[0]?.url || '/onyx14.png'} alt={item.name}
                        style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, background: '#f8f9fa' }}
                        onError={e => { e.target.src = '/onyx14.png'; }} />
                      <div className="flex-grow-1">
                        <div className="small fw-semibold">{item.name}</div>
                        <div className="small text-muted">{item.size} · Qty: {item.quantity}</div>
                      </div>
                      <span className="fw-bold small">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <hr />
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Tax (18% GST)</span><span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Shipping</span>
                  <span className={shipping === 0 ? 'text-success' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                {shipping === 0 && <div className="text-success small mb-2">🎉 Free shipping on orders above ₹50,000!</div>}
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span className="text-danger">₹{total.toLocaleString()}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CheckoutPage;
