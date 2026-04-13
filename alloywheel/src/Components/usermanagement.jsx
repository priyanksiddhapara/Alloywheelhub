// components/admin/UserManagement.jsx
import React, { useState, useEffect } from 'react'

const UserManagement = ({ users, setUsers }) => {
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    // Mock data - replace with actual API call
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Customer', orders: 5, joined: '2024-01-15' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Customer', orders: 3, joined: '2024-02-20' },
      { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'Admin', orders: 0, joined: '2024-01-01' },
    ]
    setUsers(mockUsers)
  }

  const updateUserRole = (userId, newRole) => {
    const updatedUsers = users.map(user =>
      user.id === userId ? { ...user, role: newRole } : user
    )
    setUsers(updatedUsers)
  }

  const deleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId))
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="user-management">
      <div className="management-header">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Orders</th>
            <th>Joined Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <select 
                  value={user.role}
                  onChange={(e) => updateUserRole(user.id, e.target.value)}
                  className="role-select"
                >
                  <option value="Customer">Customer</option>
                  <option value="Admin">Admin</option>
                </select>
              </td>
              <td>{user.orders}</td>
              <td>{user.joined}</td>
              <td>
                <button 
                  className="btn-delete"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserManagement