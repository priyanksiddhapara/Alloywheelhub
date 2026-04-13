import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Card, Form, Button, Alert, Spinner, InputGroup } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return; }
    if (formData.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const result = await register({ name: formData.name, email: formData.email, password: formData.password, phone: formData.phone });
      if (result.success) { toast.success('Account created!'); navigate('/'); }
      else setError(result.message || 'Registration failed');
    } catch { setError('Registration failed. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center py-5"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}>
      <Container style={{ maxWidth: 480 }}>
        <Card className="border-0 shadow-lg rounded-4">
          <Card.Body className="p-5">
            <div className="text-center mb-4">
              <div className="rounded-circle bg-danger d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: 70, height: 70 }}>
                <span className="text-white fw-bold fs-4">AW</span>
              </div>
              <h3 className="fw-bold">Create Account</h3>
              <p className="text-muted small">Join us to start shopping</p>
            </div>

            {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-medium small">Full Name *</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light"><FaUser className="text-muted" /></InputGroup.Text>
                  <Form.Control name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-medium small">Email *</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light"><FaEnvelope className="text-muted" /></InputGroup.Text>
                  <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-medium small">Phone (Optional)</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light"><FaPhone className="text-muted" /></InputGroup.Text>
                  <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit phone number" />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-medium small">Password *</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light"><FaLock className="text-muted" /></InputGroup.Text>
                  <Form.Control type={showPassword ? 'text' : 'password'} name="password" value={formData.password}
                    onChange={handleChange} placeholder="Min 6 characters" required />
                  <Button variant="outline-secondary" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-medium small">Confirm Password *</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light"><FaLock className="text-muted" /></InputGroup.Text>
                  <Form.Control type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword}
                    onChange={handleChange} placeholder="Repeat password" required />
                  <Button variant="outline-secondary" onClick={() => setShowConfirm(!showConfirm)}>
                    {showConfirm ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </InputGroup>
              </Form.Group>

              <Button type="submit" variant="danger" className="w-100 py-2 fw-semibold rounded-pill" disabled={loading}>
                {loading ? <><Spinner size="sm" className="me-2" />Creating account...</> : 'Sign Up'}
              </Button>
            </Form>

            <div className="text-center mt-4">
              <small className="text-muted">Already have an account? </small>
              <Link to="/login" className="text-danger fw-semibold small text-decoration-none">Sign in</Link>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Register;
