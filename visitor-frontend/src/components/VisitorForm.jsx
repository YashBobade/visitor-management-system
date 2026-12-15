import React, { useState, useEffect } from 'react';
import API from '../services/api';
import CameraCapture from './CameraCapture';
import './VisitorForm.css';

const VisitorForm = () => {
  const initial = {
    phoneNumber: '',
    firstName: '',
    lastName: '',
    address: '',
    purpose: '',
    reference: '',
    refContact: '',
    interviewer: '',
    remark: '',
    visitDate: new Date().toISOString().split('T')[0],
  };

  const [formData, setFormData] = useState(initial);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [references, setReferences] = useState([]);
  
  // Modal States
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/references')
      .then(res => res.json())
      .then(data => setReferences(data))
      .catch(err => console.error("Error fetching refs", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'reference') {
      const selectedRef = references.find(r => r.referenceName === value);
      setFormData({ 
        ...formData, 
        reference: value,
        refContact: selectedRef ? selectedRef.contactNo : '' 
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    if (imageFile) data.append('image', imageFile);

    // 3 second ka timer promise
    const timerPromise = new Promise(resolve => setTimeout(resolve, 3000));

    try {
      const apiPromise = API.post('', data, { 
        headers: { 'Content-Type': 'multipart/form-data' } 
      });

      // API response aur 3 sec timer dono ka wait
      await Promise.all([apiPromise, timerPromise]);

      setShowSuccess(true);
      setFormData(initial);
      setImageFile(null);
    } catch (err) {
      await timerPromise;
      setErrorMsg(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const closeSuccessModal = () => {
    setShowSuccess(false);
    window.location.reload();
  };

  return (
    <div>
      {/* Form Wrapper */}
      <div className="form-wrapper">
        <h2 className="form-title">Visitor Entry Form</h2>
        <hr className="divider" />

        <form onSubmit={handleSubmit} className="form-grid">
          <input type="text" name="firstName" placeholder="Your Name*" value={formData.firstName} onChange={handleChange} required />
          <input type="text" name="lastName" placeholder="Your Last Name*" value={formData.lastName} onChange={handleChange} required />
          <input type="tel" name="phoneNumber" placeholder="Phone Number*" value={formData.phoneNumber} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Your Address" value={formData.address} onChange={handleChange} />
          <input type="text" name="purpose" placeholder="Purpose*" value={formData.purpose} onChange={handleChange} required />
          
          <select name="reference" value={formData.reference} onChange={handleChange} required>
            <option value="">Select Reference</option>
            {references.map((r) => (
              <option key={r.id} value={r.referenceName}>{r.referenceName}</option>
            ))}
          </select>

          <input type="text" name="refContact" placeholder="Reference Number" value={formData.refContact} readOnly style={{ backgroundColor: '#fff', color: '#333' }} />

          <select name="interviewer" value={formData.interviewer} onChange={handleChange}>
            <option value="">Select Interviewer</option>
            <option>HR Manager</option>
            <option>Tech Lead</option>
            <option>Manager</option>
          </select>
          <input type="text" name="remark" placeholder="Remark*" value={formData.remark} onChange={handleChange} required />
          
          <div>
            <input type="date" name="visitDate" value={formData.visitDate} onChange={handleChange} style={{ width: '100%', boxSizing: 'border-box' }} />
          </div>

          <CameraCapture onCapture={setImageFile} />

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'SAVING...' : 'SUBMIT'}
          </button>
        </form>

        {/* --- MAP & ADDRESS SECTION --- */}
        <div className="map-section">
          <div className="address-card">
            <h3>Our Office</h3>
            <p><strong>VFlyiorns Technologies Pvt Ltd</strong></p>
            <p>Dharampeth mahila Bank, Near, opposite Bank of Baroda, Ward Number 3, Parsodi, Trimurti Nagar, Nagpur, Maharashtra 440022</p>
            <p>📞 +91 91469 02678</p>
            <p>🕒 Monday–Saturday, 10:00 AM – 6:00 PM</p>
          </div>
          
          <div className="map-container">
            <iframe 
              title="VFlyorions Technologies Pvt Ltd Location"
              src="https://www.google.com/maps?q=VFlyorions+Technologies+Pvt+Ltd,+Parsodi,+Trimurti+Nagar,+Nagpur,+Maharashtra+440022&output=embed"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* --- LOADING MODAL (3 sec) --- */}
      {loading && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center',
          alignItems: 'center', zIndex: 999
        }}>
          <div style={{
            background: 'white', padding: '40px', borderRadius: '10px',
            textAlign: 'center', maxWidth: '350px', width: '90%',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}>
            <div style={{
              border: '6px solid #f3f3f3',
              borderTop: '6px solid #cc0000',
              borderRadius: '50%',
              width: '60px',
              height: '60px',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px auto'
            }}></div>
            <h3 style={{ color: '#333', marginBottom: '10px' }}>Saving Data...</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Please wait, visitor entry is being recorded.</p>
          </div>
        </div>
      )}

      {/* --- SUCCESS MODAL --- */}
      {showSuccess && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '40px', borderRadius: '10px', textAlign: 'center', maxWidth: '400px', width: '90%', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
            <div style={{ fontSize: '50px', color: '#4caf50', marginBottom: '20px' }}>✅</div>
            <h2 style={{ color: '#333', marginBottom: '10px' }}>Data Saved!</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>Visitor entry has been successfully recorded in the system.</p>
            <button onClick={closeSuccessModal} style={{ background: '#4caf50', color: 'white', border: 'none', padding: '12px 30px', fontSize: '16px', fontWeight: 'bold', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
              OK, Add Next
            </button>
          </div>
        </div>
      )}

      {/* --- ERROR MODAL --- */}
      {errorMsg && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', textAlign: 'center', maxWidth: '400px', width: '90%', borderTop: '5px solid #cc0000' }}>
            <div style={{ fontSize: '50px', color: '#cc0000', marginBottom: '20px' }}>❌</div>
            <h2 style={{ color: '#333', marginBottom: '10px' }}>Failed to Save</h2>
            <p style={{ color: '#666', marginBottom: '25px' }}>{errorMsg}</p>
            <button onClick={() => setErrorMsg(null)} style={{ background: '#cc0000', color: 'white', border: 'none', padding: '10px 25px', fontSize: '16px', fontWeight: 'bold', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorForm;