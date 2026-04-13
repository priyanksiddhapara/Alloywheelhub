import React, { useState, useEffect } from 'react';
import {
  Table, Button, Badge, Spinner, Modal, Form, InputGroup, Row, Col
} from 'react-bootstrap';
import { FaEye, FaTrash, FaSearch } from 'react-icons/fa';
import { adminService } from '../../services/adminService';
import toast from 'react-hot-toast';

const STATUS_VARIANTS = {
  Pending: 'warning', Processing: 'primary', Shipped: 'info',
  Delivered: 'success', Cancelled: 'danger',
};

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await adminService.getAllOrders();
      setOrders(res.data || []);
    } catch {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      toast.success(`Status updated to ${newStatus}`);
      fetchOrders();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteOrder = async (orderId) => {
    if (!window.confirm('Delete this order? This cannot be undone.')) return;
    try {
      await adminService.deleteOrder(orderId);
      toast.success('Order deleted');
      fetchOrders();
    } catch {
      toast.error('Failed to delete order');
    }
  };

  const filtered = orders.filter(o => {
    const matchSearch =
      o._id?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || o.orderStatus === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Orders</h4>
          <small className="text-muted">Manage customer orders</small>
        </div>
        <Badge bg="secondary" className="fs-6">{orders.length} total</Badge>
      </div>

      <div className="bg-white rounded shadow-sm p-3 mb-3">
        <Row className="g-2">
          <Col md={6}>
            <InputGroup>
              <InputGroup.Text><FaSearch /></InputGroup.Text>
              <Form.Control
                placeholder="Search by order ID or customer..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </InputGroup>
          </Col>
          <Col md={3}>
            <Form.Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Statuses</option>
              {['Pending','Processing','Shipped','Delivered','Cancelled'].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </div>

      <div className="bg-white rounded shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-5"><Spinner variant="danger" /></div>
        ) : (
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Order ID</th><th>Customer</th><th>Date</th>
                <th>Total</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-4 text-muted">No orders found</td></tr>
              ) : filtered.map(order => (
                <tr key={order._id}>
                  <td className="font-monospace small">#{order._id?.slice(-8)}</td>
                  <td>
                    <div className="fw-medium">{order.user?.name || 'Guest'}</div>
                    <small className="text-muted">{order.user?.email}</small>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="fw-semibold">₹{order.totalPrice?.toLocaleString()}</td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={order.orderStatus}
                      onChange={e => updateStatus(order._id, e.target.value)}
                      style={{ width: 130 }}
                      className={`text-${STATUS_VARIANTS[order.orderStatus] || 'secondary'}`}
                    >
                      {['Pending','Processing','Shipped','Delivered','Cancelled'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Form.Select>
                  </td>
                  <td>
                    <Button size="sm" variant="outline-primary" className="me-2" onClick={() => setSelectedOrder(order)}>
                      <FaEye />
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => deleteOrder(order._id)}>
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      {/* Order Details Modal */}
      <Modal show={!!selectedOrder} onHide={() => setSelectedOrder(null)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Order Details — #{selectedOrder?._id?.slice(-8)}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <div>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Customer:</strong> {selectedOrder.user?.name}</p>
                  <p><strong>Email:</strong> {selectedOrder.user?.email}</p>
                  <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Payment:</strong> {selectedOrder.paymentMethod}</p>
                  <p><strong>Status:</strong>{' '}
                    <Badge bg={STATUS_VARIANTS[selectedOrder.orderStatus] || 'secondary'}>
                      {selectedOrder.orderStatus}
                    </Badge>
                  </p>
                  <p><strong>Paid:</strong> {selectedOrder.isPaid ? '✅ Yes' : '❌ No'}</p>
                </Col>
              </Row>

              <h6 className="fw-bold mb-2">Shipping Address</h6>
              <p className="text-muted small mb-3">
                {selectedOrder.shippingAddress?.street}, {selectedOrder.shippingAddress?.city},{' '}
                {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.zipCode},{' '}
                {selectedOrder.shippingAddress?.country}
              </p>

              <h6 className="fw-bold mb-2">Items</h6>
              <Table size="sm" bordered>
                <thead className="table-light">
                  <tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr>
                </thead>
                <tbody>
                  {selectedOrder.orderItems?.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price?.toLocaleString()}</td>
                      <td>₹{(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="text-end">
                <p>Subtotal: ₹{selectedOrder.itemsPrice?.toLocaleString()}</p>
                <p>Tax: ₹{selectedOrder.taxPrice?.toLocaleString()}</p>
                <p>Shipping: ₹{selectedOrder.shippingPrice?.toLocaleString()}</p>
                <p className="fw-bold fs-5">Total: ₹{selectedOrder.totalPrice?.toLocaleString()}</p>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedOrder(null)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminOrdersPage;
