// components/admin/AdminStats.jsx
import React from 'react'

const AdminStats = ({ products, orders, users }) => {
  const totalRevenue = orders?.reduce((sum, order) => sum + order.total, 0) || 0
  const pendingOrders = orders?.filter(o => o.status === 'Pending').length || 0
  const totalProducts = products?.length || 0
  const totalUsers = users?.length || 0

  return (
    <div className="admin-stats">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-value">{totalProducts}</p>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-value">{orders?.length || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-value">{pendingOrders}</p>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">${totalRevenue.toFixed(2)}</p>
        </div>

        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-value">{totalUsers}</p>
        </div>

        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p className="stat-value">
            {products?.filter(p => p.stock < 10).length || 0}
          </p>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Orders</h2>
        <table className="mini-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders?.slice(0, 5).map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>${order.total}</td>
                <td>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminStats