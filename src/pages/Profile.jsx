import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdPerson, MdEdit, MdSave, MdCancel } from 'react-icons/md';
import useAuth from '../hooks/useAuth';
import useBank from '../hooks/useBank';
import Loader from '../components/Loader';

const Profile = () => {
  const { userData } = useAuth();
  const { profileDetails, updateProfile, loadingProfile } = useBank();
  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    occupation: '',
    income: '',
    education: '',
    category: '',
    seniorCitizen: false,
    existingAccount: ''
  });

  // Load details into state when available
  useEffect(() => {
    if (userData && profileDetails) {
      setFormData({
        fullName: userData.fullName || '',
        fatherName: profileDetails.fatherName || '',
        dob: profileDetails.dob || '',
        gender: profileDetails.gender || '',
        email: userData.email || '',
        phone: userData.phone || '',
        address: profileDetails.address || '',
        city: profileDetails.city || '',
        state: profileDetails.state || '',
        pincode: profileDetails.pincode || '',
        occupation: profileDetails.occupation || '',
        income: profileDetails.income || '',
        education: profileDetails.education || '',
        category: profileDetails.category || '',
        seniorCitizen: profileDetails.seniorCitizen || false,
        existingAccount: profileDetails.existingAccount || ''
      });
    }
  }, [userData, profileDetails]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCancel = () => {
    // Reset form details
    if (userData && profileDetails) {
      setFormData({
        fullName: userData.fullName || '',
        fatherName: profileDetails.fatherName || '',
        dob: profileDetails.dob || '',
        gender: profileDetails.gender || '',
        email: userData.email || '',
        phone: userData.phone || '',
        address: profileDetails.address || '',
        city: profileDetails.city || '',
        state: profileDetails.state || '',
        pincode: profileDetails.pincode || '',
        occupation: profileDetails.occupation || '',
        income: profileDetails.income || '',
        education: profileDetails.education || '',
        category: profileDetails.category || '',
        seniorCitizen: profileDetails.seniorCitizen || false,
        existingAccount: profileDetails.existingAccount || ''
      });
    }
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error(error.message || 'Failed to update profile details.');
    } finally {
      setLoading(false);
    }
  };

  if (loadingProfile && !isEditing) {
    return <Loader message="Fetching profile logs from database..." />;
  }

  return (
    <>
      <style>
        {`
          .profile-grid-container {
            display: grid;
            grid-template-columns: 0.7fr 1.3fr;
            gap: 24px;
            margin-top: 20px;
          }

          @media (max-width: 992px) {
            .profile-grid-container {
              grid-template-columns: 1fr;
            }
          }

          .profile-left-card {
            padding: 30px;
            text-align: center;
            height: fit-content;
          }

          .profile-avatar-large {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            color: white;
            font-size: 38px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            box-shadow: 0 10px 20px var(--primary-light);
          }

          .profile-right-panel {
            padding: 40px;
          }

          .profile-section-title {
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: var(--primary);
            margin-bottom: 20px;
            padding-bottom: 8px;
            border-bottom: 1px solid var(--border-glass);
          }

          .profile-fields-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
          }

          @media (max-width: 576px) {
            .profile-fields-grid {
              grid-template-columns: 1fr;
            }
          }

          .profile-field {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .profile-field label {
            font-size: 13px;
            font-weight: 600;
            color: var(--text-secondary);
          }

          .profile-field input, .profile-field select {
            padding: 10px 14px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 15px;
            transition: all var(--transition-fast);
          }

          .profile-field input:focus, .profile-field select:focus {
            border-color: var(--primary);
            background: var(--bg-secondary);
          }

          .profile-field input:disabled, .profile-field select:disabled {
            background: transparent;
            border-color: transparent;
            padding-left: 0;
            cursor: not-allowed;
            font-weight: 600;
          }
        `}
      </style>

      {loading && <Loader message="Saving profile edits..." />}

      <div className="profile-grid-container">
        {/* Left Avatar Card */}
        <div className="profile-left-card glass-panel">
          <div className="profile-avatar-large">
            {userData?.fullName?.charAt(0).toUpperCase()}
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>{userData?.fullName}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
            Account Holder Since {userData?.createdAt ? new Date(userData.createdAt.toDate()).getFullYear() : '2026'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--border-radius-md)', padding: '14px', textAlign: 'left', border: '1px solid var(--border-glass)' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>ACCOUNT NUMBER</div>
            <div style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'monospace' }}>{userData?.accountNumber}</div>
          </div>

          {!isEditing ? (
            <button 
              className="gradient-btn" 
              style={{ width: '100%', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              onClick={() => setIsEditing(true)}
            >
              <MdEdit />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button 
                className="gradient-btn" 
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px' }}
                onClick={handleSubmit}
              >
                <MdSave />
                <span>Save</span>
              </button>
              <button 
                className="flat-btn" 
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px' }}
                onClick={handleCancel}
              >
                <MdCancel />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Info Form */}
        <div className="profile-right-panel glass-panel">
          <form onSubmit={handleSubmit}>
            {/* Section 1: Personal Details */}
            <h4 className="profile-section-title">Personal Details</h4>
            <div className="profile-fields-grid">
              <div className="profile-field">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="fullName" 
                  value={formData.fullName} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>Father's Name</label>
                <input 
                  type="text" 
                  name="fatherName" 
                  value={formData.fatherName} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>Date of Birth</label>
                <input 
                  type="text" 
                  name="dob" 
                  value={formData.dob} 
                  onChange={handleChange}
                  disabled={true} // DOB is generally static
                />
              </div>

              <div className="profile-field">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} disabled={!isEditing}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange}
                  disabled={true} // Email matches authentication
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange}
                  disabled={true} // Phone is verification tied
                />
              </div>
            </div>

            {/* Section 2: Residential Details */}
            <h4 className="profile-section-title">Residential Address</h4>
            <div className="profile-fields-grid">
              <div className="profile-field" style={{ gridColumn: isEditing ? 'auto' : '1 / -1' }}>
                <label>Address</label>
                <input 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>City</label>
                <input 
                  type="text" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>State</label>
                <input 
                  type="text" 
                  name="state" 
                  value={formData.state} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>Pincode</label>
                <input 
                  type="text" 
                  name="pincode" 
                  value={formData.pincode} 
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </div>

            {/* Section 3: Professional/Economic details */}
            <h4 className="profile-section-title">Demographics & Financial</h4>
            <div className="profile-fields-grid" style={{ marginBottom: 0 }}>
              <div className="profile-field">
                <label>Occupation</label>
                <select name="occupation" value={formData.occupation} onChange={handleChange} disabled={!isEditing}>
                  <option value="Salaried">Salaried Employee</option>
                  <option value="Self-Employed">Self Employed / Business</option>
                  <option value="Student">Student</option>
                  <option value="Retired">Retired</option>
                  <option value="Housewife">Housewife</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Annual Income</label>
                <select name="income" value={formData.income} onChange={handleChange} disabled={!isEditing}>
                  <option value="Under ₹2.5L">Under ₹2.5 Lakhs</option>
                  <option value="₹2.5L - ₹5L">₹2.5L to ₹5 Lakhs</option>
                  <option value="₹5L - ₹10L">₹5L to ₹10 Lakhs</option>
                  <option value="₹10L - ₹25L">₹10L to ₹25 Lakhs</option>
                  <option value="Over ₹25L">Over ₹25 Lakhs</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Education</label>
                <select name="education" value={formData.education} onChange={handleChange} disabled={!isEditing}>
                  <option value="Under-Graduate">Under Graduate</option>
                  <option value="Graduate">Graduate Degree</option>
                  <option value="Post-Graduate">Post Graduate</option>
                  <option value="Doctorate">Doctorate / Ph.D.</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange} disabled={!isEditing}>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Senior Citizen Status</label>
                <select 
                  name="seniorCitizen" 
                  value={formData.seniorCitizen ? 'Yes' : 'No'} 
                  onChange={(e) => setFormData(p => ({ ...p, seniorCitizen: e.target.value === 'Yes' }))} 
                  disabled={!isEditing}
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="profile-field">
                <label>Hold Existing Account?</label>
                <select name="existingAccount" value={formData.existingAccount} onChange={handleChange} disabled={!isEditing}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Profile;
