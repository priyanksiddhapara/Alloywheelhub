// components/admin/OrderManagement.jsx
import React, { useState, useEffect } from 'react'

const OrderManagement = ({ orders, setOrders }) => {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    // Mock data - replace with actual API call
    const mockOrders = [
      { id: 1001, customer: 'John Doe', date: '2024-03-15', total: 599.98, status: 'Pending', items: 2 },
      { id: 1002, customer: 'Jane Smith', date: '2024-03-14', total: 299.99, status: 'Processing', items: 1 },
      { id: 1003, customer: 'Bob Johnson', date: '2024-03-13', total: 899.97, status: 'Shipped', items: 3 },
    ]
    setOrders(mockOrders)
  }

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    )
    setOrders(updatedOrders)
    setSelectedOrder(null)
  }

  const filteredOrders = orders.filter(order => 
    filter === 'all' ? true : order.status.toLowerCase() === filter.toLowerCase()
  )

  return (
    <div className="order-management">
      <div className="filter-bar">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order.id}>
              <td>#{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.date}</td>
              <td>{order.items}</td>
              <td>${order.total}</td>
              <td>
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>
              <td>
                <button 
                  className="btn-view"
                  onClick={() => setSelectedOrder(order)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Order Details #{selectedOrder.id}</h2>
            
            <div className="order-details">
              <p><strong>Customer:</strong> {selectedOrder.customer}</p>
              <p><strong>Date:</strong> {selectedOrder.date}</p>
              <p><strong>Total:</strong> ${selectedOrder.total}</p>
              <p><strong>Current Status:</strong> {selectedOrder.status}</p>
              
              <div className="status-update">
                <label>Update Status:</label>
                <select 
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <button 
              className="btn-cancel"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default OrderManagement