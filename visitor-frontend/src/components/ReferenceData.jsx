import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import axios from 'axios';

const ReferenceData = () => {
  const [refs, setRefs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Form states (Add/Edit ke liye)
  const [formData, setFormData] = useState({ id: null, referenceName: '', contactNo: '' });
  const [isEditing, setIsEditing] = useState(false);
  
  // Modals ke States
  const [showFormModal, setShowFormModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchRefs = () => {
    axios.get('http://localhost:8080/api/references')
      .then(res => { 
        setRefs(res.data); 
        setFiltered(res.data); 
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => { fetchRefs(); }, []);

  const handleSearch = (e) => {
    const val = e.target.value.toLowerCase();
    setSearchTerm(val);
    setFiltered(refs.filter(r => r.referenceName.toLowerCase().includes(val)));
  };

  // Open Modal for Add
  const openAddModal = () => {
    setFormData({ id: null, referenceName: '', contactNo: '' });
    setIsEditing(false);
    setShowFormModal(true);
  };

  // Open Modal for Edit
  const openEditModal = (row) => {
    setFormData({ id: row.id, referenceName: row.referenceName, contactNo: row.contactNo });
    setIsEditing(true);
    setShowFormModal(true);
  };

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Add/Edit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.referenceName || !formData.contactNo) return;

    try {
      if (isEditing) {
        // Update Reference (Assuming backend has PUT /api/references/{id})
        await axios.put(`http://localhost:8080/api/references/${formData.id}`, {
          referenceName: formData.referenceName,
          contactNo: formData.contactNo
        });
      } else {
        // Add New Reference
        await axios.post('http://localhost:8080/api/references', {
          referenceName: formData.referenceName,
          contactNo: formData.contactNo
        });
      }
      setShowFormModal(false);
      fetchRefs(); // Table refresh
    } catch (error) {
      console.error("Error saving reference", error);
      alert("Failed to save reference. Check backend.");
    }
  };

  // Confirm Delete
  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await axios.delete(`http://localhost:8080/api/references/${deleteId}`);
      setDeleteId(null);
      fetchRefs();
    } catch (error) {
      console.error("Error deleting", error);
    }
  };

  const columns = [
    { name: 'Reference Name', selector: row => row.referenceName, sortable: true, cell: row => <span style={{ fontWeight: 'bold' }}>{row.referenceName}</span> },
    { name: 'Contact No', selector: row => row.contactNo, sortable: true },
    {
      name: 'Action',
      cell: (row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => openEditModal(row)} 
            style={{ background: '#0d6efd', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
          >
            Edit
          </button>
          <button 
            onClick={() => setDeleteId(row.id)} 
            style={{ background: '#cc0000', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
          >
            Delete
          </button>
        </div>
      ),
      width: '150px'
    },
  ];

  // Common Modal Styles
  const modalOverlay = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', 
    alignItems: 'center', zIndex: 1000, padding: '20px'
  };
  
  const modalContent = {
    background: 'white', padding: '30px', borderRadius: '8px',
    width: '100%', maxWidth: '450px', position: 'relative'
  };

  return (
    <div className="page-container" style={{ width: '95%', maxWidth: '1000px', margin: '20px auto', background: 'white', padding: '20px', borderRadius: '8px' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#cc0000', margin: 0 }}>Reference Data</h2>
        <button 
          onClick={openAddModal}
          style={{ background: '#4caf50', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          + Add New Reference
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Search by name..." 
          value={searchTerm}
          onChange={handleSearch}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', width: '250px' }}
        />
      </div>

      {/* Table */}
      <DataTable columns={columns} data={filtered} pagination paginationPerPage={10} progressPending={loading} highlightOnHover striped />

      {/* --- ADD/EDIT FORM MODAL --- */}
      {showFormModal && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <button 
              onClick={() => setShowFormModal(false)} 
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#cc0000' }}
            >
              ✕
            </button>
            <h3 style={{ color: '#cc0000', marginBottom: '20px' }}>
              {isEditing ? 'Edit Reference' : 'Add New Reference'}
            </h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Reference Name</label>
                <input 
                  type="text" 
                  name="referenceName" 
                  value={formData.referenceName} 
                  onChange={handleChange} 
                  placeholder="Enter Reference Name" 
                  required 
                  style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }} 
                />
              </div>
              
              <div>
                <label style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Contact Number</label>
                <input 
                  type="text" 
                  name="contactNo" 
                  value={formData.contactNo} 
                  onChange={handleChange} 
                  placeholder="Enter Contact No" 
                  required 
                  style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }} 
                />
              </div>

              <button type="submit" style={{ padding: '12px', background: isEditing ? '#0d6efd' : '#4caf50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
                {isEditing ? 'Update Reference' : 'Save Reference'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- DELETE CONFIRMATION MODAL --- */}
      {deleteId && (
        <div style={modalOverlay}>
          <div style={{ ...modalContent, maxWidth: '400px', textAlign: 'center' }}>
            <h3 style={{ color: '#cc0000', marginBottom: '15px' }}>Are you sure?</h3>
            <p style={{ marginBottom: '25px', color: '#555' }}>Do you really want to delete this reference? This might affect past records.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', background: '#ccc', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
              <button onClick={confirmDelete} style={{ padding: '10px 20px', background: '#cc0000', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ReferenceData;