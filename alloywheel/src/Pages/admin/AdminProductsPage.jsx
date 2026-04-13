import React, { useState, useEffect } from 'react';
import {
  Table, Button, Modal, Form, Badge, Spinner, Row, Col, InputGroup
} from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import { adminService } from '../../services/adminService';
import toast from 'react-hot-toast';

const ALLOY_IMAGES = [
  { label: 'Onyx 14 inch Silver', url: '/onyx14.png' },
  { label: 'Onyx 16 inch Silver', url: '/onyx16.png' },
  { label: 'Onyx 18 inch Black', url: '/onyx18.png' },
  { label: 'Onyx 20 inch Silver', url: '/onyx20.png' },
  { label: 'Onyx Dual Tone', url: '/onyxDual.png' },
  { label: 'Onyx Diamond Cut', url: '/onyxDualdiamondcut.png' },
  { label: 'Diamond 14 inch', url: '/diamond14.png' },
  { label: 'Pro Race', url: '/prorace.png' },
  { label: 'Merc 18 inch', url: '/merc18.png' },
  { label: 'Onyx Copper', url: '/onyx copper.png' },
];

const EMPTY_FORM = {
  name: '', brand: '', size: '14"', price: '', originalPrice: '',
  description: '', stock: '', category: 'alloy', featured: false,
  isAvailable: true, imageUrl: ALLOY_IMAGES[0].url,
};

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await adminService.getAllProducts();
      setProducts(res.data || []);
    } catch {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
        stock: parseInt(formData.stock),
        images: [{ url: formData.imageUrl, publicId: '' }],
      };
      delete payload.imageUrl;

      if (editingProduct) {
        await adminService.updateProduct(editingProduct._id, payload);
        toast.success('Product updated!');
      } else {
        await adminService.createProduct(payload);
        toast.success('Product created!');
      }
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name, brand: product.brand, size: product.size,
      price: product.price, originalPrice: product.originalPrice || '',
      description: product.description, stock: product.stock,
      category: product.category, featured: product.featured || false,
      isAvailable: product.isAvailable !== false,
      imageUrl: product.images?.[0]?.url || ALLOY_IMAGES[0].url,
    });
    setShowModal(true);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await adminService.deleteProduct(product._id);
      toast.success('Product deleted');
      fetchProducts();
    } catch {
      toast.error('Failed to delete product');
    }
  };

  const openAdd = () => {
    setEditingProduct(null);
    setFormData(EMPTY_FORM);
    setShowModal(true);
  };

  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.brand?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Products</h4>
          <small className="text-muted">Manage alloy wheel inventory</small>
        </div>
        <Button variant="danger" onClick={openAdd}>
          <FaPlus className="me-2" />Add Product
        </Button>
      </div>

      <div className="bg-white rounded shadow-sm p-3 mb-3">
        <InputGroup style={{ maxWidth: 360 }}>
          <InputGroup.Text><FaSearch /></InputGroup.Text>
          <Form.Control
            placeholder="Search by name or brand..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </InputGroup>
      </div>

      <div className="bg-white rounded shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-5"><Spinner variant="danger" /></div>
        ) : (
          <Table hover responsive className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Image</th><th>Name</th><th>Brand</th><th>Size</th>
                <th>Price</th><th>Stock</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-4 text-muted">No products found</td></tr>
              ) : filtered.map(product => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={product.images?.[0]?.url || ALLOY_IMAGES[0].url}
                      alt={product.name}
                      style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 6 }}
                      onError={e => { e.target.src = ALLOY_IMAGES[0].url; }}
                    />
                  </td>
                  <td className="fw-medium">{product.name}</td>
                  <td>{product.brand}</td>
                  <td>{product.size}</td>
                  <td>₹{product.price?.toLocaleString()}</td>
                  <td>
                    <Badge bg={product.stock < 10 ? 'danger' : 'success'}>
                      {product.stock} left
                    </Badge>
                  </td>
                  <td>
                    <Badge bg={product.isAvailable ? 'success' : 'secondary'}>
                      {product.isAvailable ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td>
                    <Button size="sm" variant="outline-primary" className="me-2" onClick={() => handleEdit(product)}>
                      <FaEdit />
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(product)}>
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingProduct ? 'Edit Product' : 'Add New Product'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row className="g-3">
              <Col md={6}>
                <Form.Label className="fw-medium">Name *</Form.Label>
                <Form.Control name="name" value={formData.name} onChange={handleChange} required />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Brand *</Form.Label>
                <Form.Control name="brand" value={formData.brand} onChange={handleChange} required />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Size *</Form.Label>
                <Form.Select name="size" value={formData.size} onChange={handleChange}>
                  {['12"','14"','16"','18"','20"'].map(s => <option key={s} value={s}>{s}</option>)}
                </Form.Select>
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Category *</Form.Label>
                <Form.Select name="category" value={formData.category} onChange={handleChange}>
                  <option value="alloy">Alloy Wheel</option>
                  <option value="steel">Steel Wheel</option>
                  <option value="accessories">Accessory</option>
                </Form.Select>
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Price (₹) *</Form.Label>
                <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} required min={0} />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Original Price (₹)</Form.Label>
                <Form.Control type="number" name="originalPrice" value={formData.originalPrice} onChange={handleChange} min={0} />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Stock *</Form.Label>
                <Form.Control type="number" name="stock" value={formData.stock} onChange={handleChange} required min={0} />
              </Col>
              <Col md={6}>
                <Form.Label className="fw-medium">Image</Form.Label>
                <Form.Select name="imageUrl" value={formData.imageUrl} onChange={handleChange}>
                  {ALLOY_IMAGES.map((img, i) => (
                    <option key={i} value={img.url}>{img.label}</option>
                  ))}
                </Form.Select>
                <img src={formData.imageUrl} alt="preview" className="mt-2 rounded" style={{ height: 80, objectFit: 'cover' }} />
              </Col>
              <Col md={12}>
                <Form.Label className="fw-medium">Description *</Form.Label>
                <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} required />
              </Col>
              <Col md={6}>
                <Form.Check type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} label="Featured Product" />
              </Col>
              <Col md={6}>
                <Form.Check type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleChange} label="Available for Sale" />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="danger" type="submit" disabled={saving}>
              {saving ? <Spinner size="sm" className="me-2" /> : null}
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminProductsPage;
