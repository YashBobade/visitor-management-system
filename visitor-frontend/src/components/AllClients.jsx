import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import API from '../services/api';

const AllClients = () => {
  const [visitors, setVisitors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals ke States
  const [selectedImage, setSelectedImage] = useState(null);
  const [deleteId, setDeleteId] = useState(null); // Delete confirmation ke liye
  const [editData, setEditData] = useState(null); // Edit form ke liye
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    API.get('').then((r) => {
      // Descending order (latest pehle) - id ke basis par
      const sortedData = r.data.sort((a, b) => b.id - a.id);
      setVisitors(sortedData);
      setFiltered(sortedData);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const fetchVisitors = () => {
    API.get('').then((r) => {
      setVisitors(r.data);
      setFiltered(r.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  const handleSearch = (e) => {
    const val = e.target.value.toLowerCase();
    setSearchTerm(val);
    const filteredData = visitors.filter(v => 
      v.firstName.toLowerCase().includes(val) || 
      v.lastName.toLowerCase().includes(val) ||
      v.phoneNumber.includes(val)
    );
    setFiltered(filteredData);
  };

  // --- DELETE LOGIC ---
  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await API.delete(`/${deleteId}`);
      setVisitors(visitors.filter((v) => v.id !== deleteId));
      setFiltered(filtered.filter((v) => v.id !== deleteId));
      setDeleteId(null); // Modal band karo
    } catch (error) {
      alert("Failed to delete");
    }
  };

  // --- EDIT LOGIC ---
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    
    // FormData banate hain kyunki image upload ho sakti hai
    const data = new FormData();
    Object.keys(editData).forEach(key => {
      if(editData[key] !== null) data.append(key, editData[key]);
    });

    try {
      await API.put(`/${editData.id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      fetchVisitors(); // Data refresh karo
      setEditData(null); // Modal band karo
    } catch (error) {
      console.error(error);
      alert("Update failed");
    } finally {
      setIsUpdating(false);
    }
  };

  const columns = [
    {
      name: 'Image',
      cell: (row) => row.imageUrl ? (
        <img 
          src={row.imageUrl} 
          width="40" height="40" 
          style={{ borderRadius: '50%', margin: '5px 0', objectFit: 'cover', cursor: 'pointer' }} 
          alt="visitor" 
          onClick={() => setSelectedImage(row.imageUrl)} 
        />
      ) : 'N/A',
      width: '80px',
    },
    {
      name: 'Name',
      selector: row => `${row.firstName} ${row.lastName}`,
      sortable: true,
      cell: (row) => (
        <div>
          <div style={{ fontWeight: 'bold' }}>{row.firstName} {row.lastName}</div>
          {row.isRevisit && (
            <span style={{ fontSize: '10px', background: '#ff9800', color: 'white', padding: '2px 6px', borderRadius: '3px', display: 'inline-block', marginTop: '4px' }}>
              Revisit
            </span>
          )}
        </div>
      ),
    },
    { name: 'Contact', selector: row => row.phoneNumber, sortable: true },
    { name: 'Purpose', selector: row => row.purpose },
    { name: 'Reference', selector: row => row.reference },
    { name: 'Interviewer', selector: row => row.interviewer },
    { name: 'Date', selector: row => row.visitDate, sortable: true },
    {
      name: 'Action',
      cell: (row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setEditData(row)} 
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
    },
  ];

  // Modal CSS Style
  const modalOverlay = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', 
    alignItems: 'center', zIndex: 1000, padding: '20px'
  };
  
  const modalContent = {
    background: 'white', padding: '30px', borderRadius: '8px',
    width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto',
    position: 'relative'
  };

  return (
    <div className="page-container" style={{ width: '95%', maxWidth: '1200px', margin: '20px auto', background: 'white', padding: '20px', borderRadius: '8px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#cc0000', margin: 0 }}>All Client Data ({filtered.length})</h2>
        <input 
          type="text" placeholder="Search..." value={searchTerm} onChange={handleSearch}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', width: '250px' }}
        />
      </div>

      <DataTable columns={columns} data={filtered} pagination paginationPerPage={10} progressPending={loading} highlightOnHover striped />

      {/* --- 1. IMAGE MODAL --- */}
      {selectedImage && (
        <div style={modalOverlay} onClick={() => setSelectedImage(null)}>
          <div style={{ position: 'relative' }}>
            <img src={selectedImage} alt="Large View" style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '8px' }} />
            <button onClick={() => setSelectedImage(null)} style={{ position: 'absolute', top: '-15px', right: '-15px', background: '#cc0000', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', fontSize: '18px', cursor: 'pointer' }}>✕</button>
          </div>
        </div>
      )}

      {/* --- 2. DELETE CONFIRMATION MODAL --- */}
      {deleteId && (
        <div style={modalOverlay}>
          <div style={{ ...modalContent, maxWidth: '400px', textAlign: 'center' }}>
            <h3 style={{ color: '#cc0000', marginBottom: '15px' }}>Are you sure?</h3>
            <p style={{ marginBottom: '25px', color: '#555' }}>Do you really want to delete this client's record? This action cannot be undone.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', background: '#ccc', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
              <button onClick={confirmDelete} style={{ padding: '10px 20px', background: '#cc0000', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* --- 3. EDIT FORM MODAL --- */}
      {editData && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <button onClick={() => setEditData(null)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#cc0000' }}>✕</button>
            <h3 style={{ color: '#cc0000', marginBottom: '20px' }}>Edit Client Data</h3>
            
            <form onSubmit={handleUpdateSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <input type="text" name="firstName" value={editData.firstName} onChange={handleEditChange} placeholder="First Name" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" name="lastName" value={editData.lastName} onChange={handleEditChange} placeholder="Last Name" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              
              <input type="text" name="phoneNumber" value={editData.phoneNumber} onChange={handleEditChange} placeholder="Phone Number" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" name="purpose" value={editData.purpose} onChange={handleEditChange} placeholder="Purpose" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              
              <input type="text" name="address" value={editData.address || ''} onChange={handleEditChange} placeholder="Address" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', gridColumn: 'span 2' }} />
              <input type="text" name="remark" value={editData.remark} onChange={handleEditChange} placeholder="Remark" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', gridColumn: 'span 2' }} />

              {/* Image Update Optional */}
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Update Image (Optional)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setEditData({...editData, image: e.target.files[0]})} 
                  style={{ padding: '5px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' }}
                />
              </div>

              <button type="submit" disabled={isUpdating} style={{ gridColumn: 'span 2', padding: '12px', background: '#0d6efd', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
                {isUpdating ? 'Updating...' : 'Update Data'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AllClients;