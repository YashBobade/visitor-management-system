import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import API from '../services/api';

const Revisits = () => {
  const [visitors, setVisitors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null); // Modal ke liye

  useEffect(() => {
    API.get('').then((r) => {
      // Sirf Revisit wale records filter karo
      const revisitData = r.data.filter(v => v.isRevisit === true || v.revisit === true);
      setVisitors(revisitData);
      setFiltered(revisitData);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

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

  const columns = [
    {
      name: 'Image',
      cell: (row) => row.imageUrl ? (
        <img 
          src={row.imageUrl} 
          width="40" 
          height="40" 
          style={{ borderRadius: '50%', margin: '5px 0', objectFit: 'cover', cursor: 'pointer' }} 
          alt="visitor" 
          onClick={() => setSelectedImage(row.imageUrl)} // Click par modal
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
          <span style={{ fontSize: '10px', background: '#ff9800', color: 'white', padding: '2px 6px', borderRadius: '3px', display: 'inline-block', marginTop: '4px' }}>
            Revisit
          </span>
        </div>
      ),
    },
    { name: 'Contact', selector: row => row.phoneNumber, sortable: true },
    { name: 'Purpose', selector: row => row.purpose },
    { name: 'Reference', selector: row => row.reference },
    { name: 'Interviewer', selector: row => row.interviewer },
    { name: 'Date', selector: row => row.visitDate, sortable: true },
  ];

  return (
    <div className="page-container" style={{ width: '95%', maxWidth: '1200px', margin: '20px auto', background: 'white', padding: '20px', borderRadius: '8px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#cc0000', margin: 0 }}>Revisit History ({filtered.length})</h2>
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchTerm}
          onChange={handleSearch}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', background: 'white', color: 'black', width: '250px' }}
        />
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        pagination
        paginationPerPage={10}
        progressPending={loading}
        highlightOnHover
        striped
        noDataComponent={<div style={{ padding: '20px', color: '#666' }}>No revisit data found.</div>}
      />

      {/* --- IMAGE MODAL --- */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', 
            alignItems: 'center', zIndex: 1000, padding: '20px'
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div style={{ position: 'relative', maxWidth: '90%', maxHeight: '90%' }}>
            <img 
              src={selectedImage} 
              alt="Large View" 
              style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)', objectFit: 'contain' }} 
            />
            <button 
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute', top: '-15px', right: '-15px',
                background: '#cc0000', color: 'white', border: 'none',
                borderRadius: '50%', width: '35px', height: '35px',
                fontSize: '18px', cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Revisits;