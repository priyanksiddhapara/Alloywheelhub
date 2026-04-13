import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        if (result.user?.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          setError('Access denied. Admin privileges required.');
          // Remove the wrongly stored token
          localStorage.removeItem('adminToken');
        }
      } else {
        setError(result.message || 'Invalid credentials');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
    >
      <Container style={{ maxWidth: 420 }}>
        <Card className="shadow-lg border-0 rounded-4">
          <Card.Body className="p-5">
            <div className="text-center mb-4">
              <div
                className="rounded-circle bg-danger d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: 72, height: 72 }}
              >
                <FaLock size={28} color="white" />
              </div>
              <h3 className="fw-bold">Admin Login</h3>
              <p className="text-muted small">AlloyHub Admin Panel</p>
            </div>

            {error && <Alert variant="danger" className="py-2">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-medium">Email</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <FaEnvelope className="text-muted" />
                  </span>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@alloywheels.com"
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-medium">Password</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <FaLock className="text-muted" />
                  </span>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </Form.Group>

              <Button
                type="submit"
                variant="danger"
                className="w-100 py-2 fw-semibold"
                disabled={loading}
              >
                {loading ? <Spinner size="sm" className="me-2" /> : null}
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <small className="text-muted">
                Default: admin@alloywheels.com / Admin123
              </small>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default AdminLoginPage;
