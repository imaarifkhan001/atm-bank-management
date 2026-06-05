import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdPerson, MdAssignment, MdCheckCircle, MdContentCopy, MdPrint, MdArrowBack, MdArrowForward } from 'react-icons/md';
import useAuth from '../hooks/useAuth';
import { generateAccountNumber, generatePin, copyToClipboard, triggerPrint } from '../utils/helpers';
import { isAccountNumberTaken } from '../services/dbService';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Registration credentials (generated after Step 2 completes)
  const [credentials, setCredentials] = useState({
    accountNumber: '',
    pin: '',
  });

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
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

    // Step 2: Additional Details
    occupation: '',
    income: '',
    education: '',
    category: '',
    seniorCitizen: '',
    existingAccount: '',
  });

  // Validation States
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const pinRegex = /^\d{6}$/;

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.fatherName.trim()) newErrors.fatherName = "Father's Name is required";
    if (!formData.dob) newErrors.dob = 'Date of Birth is required';
    if (!formData.gender) newErrors.gender = 'Gender selection is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number';
    }

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';

    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!pinRegex.test(formData.pincode)) {
      newErrors.pincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.occupation) newErrors.occupation = 'Occupation is required';
    if (!formData.income) newErrors.income = 'Annual Income range is required';
    if (!formData.education) newErrors.education = 'Educational Qualification is required';
    if (!formData.category) newErrors.category = 'Category selection is required';
    if (!formData.seniorCitizen) newErrors.seniorCitizen = 'Please specify Senior Citizen status';
    if (!formData.existingAccount) newErrors.existingAccount = 'Please specify if you hold an existing account';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    } else {
      toast.error('Please resolve the errors in the form.');
    }
  };

  const handlePrevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) {
      toast.error('Please select all required details.');
      return;
    }

    setLoading(true);
    try {
      // 1. Generate unique account number (double check collision in Firestore)
      let accountNum = generateAccountNumber();
      let isTaken = await isAccountNumberTaken(accountNum);
      
      // Retry in the rare case of a collision
      let attempts = 0;
      while (isTaken && attempts < 5) {
        accountNum = generateAccountNumber();
        isTaken = await isAccountNumberTaken(accountNum);
        attempts++;
      }

      if (isTaken) {
        throw new Error('Database is busy. Please try again.');
      }

      // 2. Generate unique 4-digit PIN
      const newPin = generatePin();

      // 3. Register user and create records in Firestore
      await register(accountNum, newPin, formData, formData);

      // Save credentials for presentation
      setCredentials({
        accountNumber: accountNum,
        pin: newPin,
      });

      setStep(3); // Go to success page
      toast.success('Account created successfully!');
    } catch (error) {
      console.error('Registration failed:', error);
      toast.error(error.message || 'Onboarding failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAcc = () => {
    copyToClipboard(credentials.accountNumber);
    toast.info('Account number copied to clipboard!');
  };

  const handleCopyPin = () => {
    copyToClipboard(credentials.pin);
    toast.info('PIN copied to clipboard!');
  };

  return (
    <>
      <style>
        {`
          .auth-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            background: linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-primary) 100%);
          }

          .auth-card {
            width: 100%;
            max-width: 680px;
            padding: 40px;
          }

          .auth-header {
            text-align: center;
            margin-bottom: 30px;
          }

          .auth-header h2 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
          }

          .auth-header p {
            color: var(--text-secondary);
            font-size: 14px;
          }

          /* Progress Indicator */
          .step-indicators {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-bottom: 35px;
          }

          .step-dot {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 600;
            color: var(--text-tertiary);
          }

          .step-dot.active {
            color: var(--primary);
          }

          .step-number {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            border: 2px solid var(--text-tertiary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
          }

          .step-dot.active .step-number {
            border-color: var(--primary);
            background: var(--primary-light);
          }

          .step-line {
            height: 2px;
            flex: 1;
            max-width: 80px;
            background: var(--border-glass);
          }

          /* Form grid spacing */
          .form-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }

          @media (max-width: 576px) {
            .form-grid {
              grid-template-columns: 1fr;
            }
          }

          .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 16px;
          }

          .form-group.full-width {
            grid-column: 1 / -1;
          }

          .form-group label {
            font-size: 14px;
            font-weight: 600;
            color: var(--text-secondary);
          }

          .form-group input, .form-group select {
            padding: 12px 16px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 15px;
            transition: all var(--transition-fast);
          }

          .form-group input:focus, .form-group select:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-glow);
            background: var(--bg-secondary);
          }

          .error-text {
            font-size: 12px;
            color: var(--danger);
            margin-top: 4px;
          }

          .btn-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 24px;
            gap: 16px;
          }

          .flat-btn {
            background: none;
            border: 1px solid var(--border-glass-hover);
            color: var(--text-primary);
            padding: 12px 24px;
            border-radius: var(--border-radius-md);
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all var(--transition-fast);
          }

          .flat-btn:hover {
            background: var(--bg-tertiary);
          }

          /* Credentials Page */
          .success-credential-card {
            background: linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%);
            border: 1px solid var(--border-glass-hover);
            border-radius: var(--border-radius-lg);
            padding: 30px;
            margin: 24px 0;
            text-align: center;
          }

          .credential-display {
            background: var(--bg-primary);
            border: 1px dashed var(--border-glass);
            border-radius: var(--border-radius-md);
            padding: 14px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
          }

          .credential-display span {
            font-size: 20px;
            font-family: var(--font-secondary);
            font-weight: 700;
            letter-spacing: 1px;
          }

          .copy-btn {
            background: none;
            border: none;
            color: var(--primary);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            padding: 4px;
            border-radius: 4px;
            transition: background var(--transition-fast);
          }

          .copy-btn:hover {
            background: var(--primary-light);
          }
          
          /* Slip Printable Version */
          #print-slip-area {
            display: none;
          }
        `}
      </style>

      <div className="auth-container">
        <motion.div 
          className="auth-card glass-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {step < 3 && (
            <div className="auth-header">
              <h2>Open a Bank Account</h2>
              <p>Sign up in under 5 minutes to access our digital banking experience</p>
            </div>
          )}

          {/* Stepper Indicators */}
          {step < 3 && (
            <div className="step-indicators">
              <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <span>Personal Details</span>
              </div>
              <div className="step-line"></div>
              <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <span>Additional Details</span>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      name="fullName" 
                      value={formData.fullName} 
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                    />
                    {errors.fullName && <div className="error-text">{errors.fullName}</div>}
                  </div>

                  <div className="form-group">
                    <label>Father's Name *</label>
                    <input 
                      type="text" 
                      name="fatherName" 
                      value={formData.fatherName} 
                      onChange={handleChange}
                      placeholder="e.g. Richard Doe"
                    />
                    {errors.fatherName && <div className="error-text">{errors.fatherName}</div>}
                  </div>

                  <div className="form-group">
                    <label>Date of Birth *</label>
                    <input 
                      type="date" 
                      name="dob" 
                      value={formData.dob} 
                      onChange={handleChange}
                    />
                    {errors.dob && <div className="error-text">{errors.dob}</div>}
                  </div>

                  <div className="form-group">
                    <label>Gender *</label>
                    <select name="gender" value={formData.gender} onChange={handleChange}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && <div className="error-text">{errors.gender}</div>}
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange}
                      placeholder="john.doe@example.com"
                    />
                    {errors.email && <div className="error-text">{errors.email}</div>}
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      maxLength="10"
                    />
                    {errors.phone && <div className="error-text">{errors.phone}</div>}
                  </div>

                  <div className="form-group full-width">
                    <label>Residential Address *</label>
                    <input 
                      type="text" 
                      name="address" 
                      value={formData.address} 
                      onChange={handleChange}
                      placeholder="Street address, Flat/House no."
                    />
                    {errors.address && <div className="error-text">{errors.address}</div>}
                  </div>

                  <div className="form-group">
                    <label>City *</label>
                    <input 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange}
                      placeholder="e.g. Mumbai"
                    />
                    {errors.city && <div className="error-text">{errors.city}</div>}
                  </div>

                  <div className="form-group">
                    <label>State *</label>
                    <input 
                      type="text" 
                      name="state" 
                      value={formData.state} 
                      onChange={handleChange}
                      placeholder="e.g. Maharashtra"
                    />
                    {errors.state && <div className="error-text">{errors.state}</div>}
                  </div>

                  <div className="form-group">
                    <label>Pincode *</label>
                    <input 
                      type="text" 
                      name="pincode" 
                      value={formData.pincode} 
                      onChange={handleChange}
                      placeholder="e.g. 400001"
                      maxLength="6"
                    />
                    {errors.pincode && <div className="error-text">{errors.pincode}</div>}
                  </div>
                </div>

                <div className="btn-row" style={{ justifyContent: 'flex-end' }}>
                  <button className="gradient-btn" onClick={handleNextStep}>
                    <span>Continue</span>
                    <MdArrowForward style={{ marginLeft: '6px' }} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="form-grid">
                  <div className="form-group">
                    <label>Occupation *</label>
                    <select name="occupation" value={formData.occupation} onChange={handleChange}>
                      <option value="">Select Occupation</option>
                      <option value="Salaried">Salaried Employee</option>
                      <option value="Self-Employed">Self Employed / Business</option>
                      <option value="Student">Student</option>
                      <option value="Retired">Retired</option>
                      <option value="Housewife">Housewife</option>
                    </select>
                    {errors.occupation && <div className="error-text">{errors.occupation}</div>}
                  </div>

                  <div className="form-group">
                    <label>Annual Income *</label>
                    <select name="income" value={formData.income} onChange={handleChange}>
                      <option value="">Select Income Bracket</option>
                      <option value="Under ₹2.5L">Under ₹2.5 Lakhs</option>
                      <option value="₹2.5L - ₹5L">₹2.5L to ₹5 Lakhs</option>
                      <option value="₹5L - ₹10L">₹5L to ₹10 Lakhs</option>
                      <option value="₹10L - ₹25L">₹10L to ₹25 Lakhs</option>
                      <option value="Over ₹25L">Over ₹25 Lakhs</option>
                    </select>
                    {errors.income && <div className="error-text">{errors.income}</div>}
                  </div>

                  <div className="form-group">
                    <label>Education *</label>
                    <select name="education" value={formData.education} onChange={handleChange}>
                      <option value="">Select Educational Level</option>
                      <option value="Under-Graduate">Under Graduate</option>
                      <option value="Graduate">Graduate Degree</option>
                      <option value="Post-Graduate">Post Graduate</option>
                      <option value="Doctorate">Doctorate / Ph.D.</option>
                      <option value="Others">Others</option>
                    </select>
                    {errors.education && <div className="error-text">{errors.education}</div>}
                  </div>

                  <div className="form-group">
                    <label>Category *</label>
                    <select name="category" value={formData.category} onChange={handleChange}>
                      <option value="">Select Category</option>
                      <option value="General">General</option>
                      <option value="OBC">OBC</option>
                      <option value="SC">SC</option>
                      <option value="ST">ST</option>
                    </select>
                    {errors.category && <div className="error-text">{errors.category}</div>}
                  </div>

                  <div className="form-group">
                    <label>Senior Citizen *</label>
                    <select name="seniorCitizen" value={formData.seniorCitizen} onChange={handleChange}>
                      <option value="">Are you a Senior Citizen?</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    {errors.seniorCitizen && <div className="error-text">{errors.seniorCitizen}</div>}
                  </div>

                  <div className="form-group">
                    <label>Existing Account holder? *</label>
                    <select name="existingAccount" value={formData.existingAccount} onChange={handleChange}>
                      <option value="">Do you hold another account here?</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    {errors.existingAccount && <div className="error-text">{errors.existingAccount}</div>}
                  </div>
                </div>

                <div className="btn-row">
                  <button className="flat-btn" onClick={handlePrevStep}>
                    <MdArrowBack />
                    <span>Back</span>
                  </button>
                  <button 
                    className="gradient-btn" 
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    <span>{loading ? 'Submitting...' : 'Register'}</span>
                    {!loading && <MdCheckCircle style={{ marginLeft: '6px' }} />}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{ color: 'var(--success)', fontSize: '54px', marginBottom: '16px' }}>
                  <MdCheckCircle style={{ display: 'inline-block' }} />
                </div>
                
                <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Congratulations!</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  Your account has been created. Use the credentials below to access the ATM Terminal.
                </p>

                <div className="success-credential-card">
                  <div className="form-group" style={{ textAlign: 'left', marginBottom: '20px' }}>
                    <label>YOUR ACCOUNT NUMBER</label>
                    <div className="credential-display">
                      <span>{credentials.accountNumber}</span>
                      <button className="copy-btn" onClick={handleCopyAcc}>
                        <MdContentCopy />
                      </button>
                    </div>
                  </div>

                  <div className="form-group" style={{ textAlign: 'left', marginBottom: '10px' }}>
                    <label>YOUR 4-DIGIT ATM PIN</label>
                    <div className="credential-display">
                      <span>{credentials.pin}</span>
                      <button className="copy-btn" onClick={handleCopyPin}>
                        <MdContentCopy />
                      </button>
                    </div>
                  </div>
                  <p style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: '600', marginTop: '10px' }}>
                    ⚠️ Note: Keep your PIN secret. Never share it with anyone.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <button className="flat-btn" onClick={triggerPrint}>
                    <MdPrint />
                    <span>Print Slip</span>
                  </button>
                  <button className="flat-btn" onClick={triggerPrint}>
                    <span>Download PDF</span>
                  </button>
                </div>

                <Link to="/login" className="gradient-btn" style={{ display: 'inline-block', width: '100%', padding: '14px' }}>
                  Proceed to Login / ATM Terminal
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {step < 3 && (
            <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              Already registered? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Login here</Link>
            </div>
          )}
        </motion.div>
      </div>

      {/* Slip Markup purely for printing */}
      {step === 3 && (
        <div id="print-slip-area">
          <div style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '20px', marginBottom: '30px' }}>
            <h1 style={{ fontSize: '28px', textTransform: 'uppercase', letterSpacing: '1px' }}>Apex Bank Ltd</h1>
            <p>ATM Onboarding Registration Slip</p>
            <p style={{ fontSize: '12px', color: '#666' }}>Date: {new Date().toLocaleString()}</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
            <div><strong>Full Name:</strong> {formData.fullName}</div>
            <div><strong>Email Address:</strong> {formData.email}</div>
            <div><strong>Phone Number:</strong> {formData.phone}</div>
            <div><strong>Residential City:</strong> {formData.city}</div>
            <div><strong>State:</strong> {formData.state}</div>
            <div><strong>Pincode:</strong> {formData.pincode}</div>
          </div>
          
          <div style={{ background: '#f5f5f5', border: '1px solid #ddd', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
            <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#111' }}>CREDENTIALS (CONFIDENTIAL)</h3>
            <div style={{ marginBottom: '10px', fontSize: '18px' }}>
              <strong>ACCOUNT NUMBER:</strong> <span style={{ fontFamily: 'monospace', letterSpacing: '1px', fontWeight: 'bold' }}>{credentials.accountNumber}</span>
            </div>
            <div style={{ fontSize: '18px' }}>
              <strong>4-DIGIT ATM PIN:</strong> <span style={{ fontFamily: 'monospace', letterSpacing: '1px', fontWeight: 'bold' }}>{credentials.pin}</span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #ccc', paddingTop: '20px', fontSize: '11px', color: '#555', textAlign: 'center' }}>
            <p><strong>Disclaimer:</strong> This is a computer-generated slip. Please memorize your PIN immediately and destroy this slip. Apex Bank never asks for your PIN.</p>
            <p>Support: support@apexbank.com | Toll-Free: 1800-APEX-BANK</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Register;
