import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdAccountBalance, MdLock, MdKeyboard, MdBackspace } from 'react-icons/md';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [accountNumber, setAccountNumber] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeInput, setActiveInput] = useState('account'); // 'account' or 'pin'

  // Retrieve redirects if they exist
  const from = location.state?.from?.pathname || '/dashboard';

  const handleKeypadPress = (num) => {
    if (activeInput === 'account') {
      if (accountNumber.length < 10) {
        setAccountNumber((prev) => prev + num);
      }
      if (accountNumber.length === 9) {
        // Automatically move to PIN field
        setActiveInput('pin');
      }
    } else {
      if (pin.length < 4) {
        setPin((prev) => prev + num);
      }
    }
  };

  const handleKeypadClear = () => {
    if (activeInput === 'account') {
      setAccountNumber('');
    } else {
      setPin('');
    }
  };

  const handleKeypadBackspace = () => {
    if (activeInput === 'account') {
      setAccountNumber((prev) => prev.slice(0, -1));
    } else {
      setPin((prev) => prev.slice(0, -1));
      if (pin.length === 0) {
        setActiveInput('account');
      }
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    
    if (accountNumber.length !== 10) {
      toast.error('Account number must be exactly 10 digits.');
      return;
    }
    if (pin.length !== 4) {
      toast.error('ATM PIN must be exactly 4 digits.');
      return;
    }

    setLoading(true);
    try {
      await login(accountNumber, pin);
      toast.success('Successfully authenticated!');
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      let errorMsg = 'Invalid Account Number or PIN.';
      if (error.code === 'auth/network-request-failed') {
        errorMsg = 'Network connection failed. Please check your internet.';
      }
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .login-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            background: linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-primary) 100%);
          }

          .login-wrapper {
            width: 100%;
            max-width: 900px;
            display: grid;
            grid-template-columns: 1fr 1.1fr;
            border-radius: var(--border-radius-xl);
            overflow: hidden;
          }

          @media (max-width: 768px) {
            .login-wrapper {
              grid-template-columns: 1fr;
            }
            .login-brand-side {
              display: none;
            }
          }

          /* Brand Side */
          .login-brand-side {
            background: linear-gradient(135deg, var(--primary), var(--accent));
            padding: 40px;
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
          }

          .login-brand-logo {
            font-size: 24px;
            font-weight: 800;
            letter-spacing: 0.5px;
            z-index: 2;
          }

          .login-brand-content {
            margin: 60px 0;
            z-index: 2;
          }

          .login-brand-content h2 {
            font-size: 36px;
            font-weight: 800;
            line-height: 1.2;
            margin-bottom: 16px;
          }

          .login-brand-content p {
            font-size: 15px;
            opacity: 0.85;
            line-height: 1.6;
          }

          .login-brand-footer {
            font-size: 12px;
            opacity: 0.7;
            z-index: 2;
          }

          /* Form Side */
          .login-form-side {
            padding: 40px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .login-form-header {
            margin-bottom: 24px;
          }

          .login-form-header h3 {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 6px;
          }

          .login-form-header p {
            font-size: 14px;
            color: var(--text-secondary);
          }

          .input-icon-wrapper {
            position: relative;
            display: flex;
            align-items: center;
          }

          .input-icon-wrapper svg {
            position: absolute;
            left: 16px;
            font-size: 20px;
            color: var(--text-tertiary);
            transition: color var(--transition-fast);
          }

          .input-icon-wrapper input {
            width: 100%;
            padding: 14px 16px 14px 48px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 16px;
            transition: all var(--transition-fast);
          }

          .input-icon-wrapper input:focus, .input-icon-wrapper.active input {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-glow);
            background: var(--bg-secondary);
          }
          
          .input-icon-wrapper.active svg {
            color: var(--primary);
          }

          .form-group label {
            font-size: 13px;
            font-weight: 600;
            color: var(--text-secondary);
            margin-bottom: 6px;
            display: block;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          /* Virtual ATM Keypad */
          .atm-keypad {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-top: 24px;
            padding: 16px;
            background: var(--bg-tertiary);
            border-radius: var(--border-radius-lg);
            border: 1px solid var(--border-glass);
          }

          .keypad-btn {
            height: 50px;
            background: var(--bg-secondary);
            border: 1px solid var(--border-glass);
            color: var(--text-primary);
            border-radius: var(--border-radius-md);
            font-size: 18px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.02);
            transition: all var(--transition-fast);
          }

          .keypad-btn:hover {
            background: var(--bg-primary);
            transform: scale(1.02);
            border-color: var(--text-tertiary);
          }

          .keypad-btn:active {
            transform: scale(0.98);
          }

          .keypad-btn.action-btn {
            font-size: 13px;
            font-weight: 600;
            text-transform: uppercase;
          }

          .keypad-btn.clear {
            color: var(--warning);
            background: var(--warning-light);
            border-color: rgba(245, 158, 11, 0.2);
          }
          .keypad-btn.clear:hover {
            background: var(--warning);
            color: white;
          }

          .keypad-btn.back {
            color: var(--danger);
            background: var(--danger-light);
            border-color: rgba(239, 68, 68, 0.2);
          }
          .keypad-btn.back:hover {
            background: var(--danger);
            color: white;
          }

          .keypad-btn.enter {
            color: var(--success);
            background: var(--success-light);
            border-color: rgba(16, 185, 129, 0.2);
          }
          .keypad-btn.enter:hover {
            background: var(--success);
            color: white;
          }

          .submit-btn {
            width: 100%;
            margin-top: 20px;
            padding: 14px;
            font-size: 16px;
          }

          .register-prompt {
            text-align: center;
            margin-top: 24px;
            font-size: 14px;
            color: var(--text-secondary);
          }
        `}
      </style>

      <div className="login-container">
        <motion.div 
          className="login-wrapper glass-panel"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Brand Panel */}
          <div className="login-brand-side">
            <div className="login-brand-logo">
              <span>APEX</span>
              <span style={{ fontWeight: '400' }}>BANK</span>
            </div>
            
            <div className="login-brand-content">
              <h2>Secure ATM Access</h2>
              <p>Welcome to our interactive ATM portal. Input your 10-digit account number and secure 4-digit PIN using either your keyboard or our physical-style numeric terminal pad.</p>
            </div>

            <div className="login-brand-footer">
              &copy; {new Date().getFullYear()} Apex Bank. PCI-DSS Certified Security.
            </div>
            
            {/* Ambient Blobs */}
            <div style={{ position: 'absolute', width: '200px', height: '200px', top: '-50px', right: '-50px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
          </div>

          {/* Form Panel */}
          <div className="login-form-side">
            <div className="login-form-header">
              <h3>ATM Terminal</h3>
              <p>Please enter your credentials to initiate transaction session</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label>Account Number</label>
                <div 
                  className={`input-icon-wrapper ${activeInput === 'account' ? 'active' : ''}`}
                  onClick={() => setActiveInput('account')}
                >
                  <MdAccountBalance />
                  <input 
                    type="text" 
                    value={accountNumber} 
                    onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    onFocus={() => setActiveInput('account')}
                    placeholder="Enter 10-digit number"
                    maxLength="10"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label>ATM PIN</label>
                <div 
                  className={`input-icon-wrapper ${activeInput === 'pin' ? 'active' : ''}`}
                  onClick={() => setActiveInput('pin')}
                >
                  <MdLock />
                  <input 
                    type="password" 
                    value={pin} 
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    onFocus={() => setActiveInput('pin')}
                    placeholder="••••"
                    maxLength="4"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* ATM Virtual Keypad */}
              <div className="atm-keypad">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button 
                    key={num} 
                    type="button" 
                    className="keypad-btn"
                    onClick={() => handleKeypadPress(num.toString())}
                    disabled={loading}
                  >
                    {num}
                  </button>
                ))}
                
                {/* Row 4: Clear, 0, Backspace */}
                <button 
                  type="button" 
                  className="keypad-btn action-btn clear"
                  onClick={handleKeypadClear}
                  disabled={loading}
                >
                  Clear
                </button>
                <button 
                  type="button" 
                  className="keypad-btn"
                  onClick={() => handleKeypadPress('0')}
                  disabled={loading}
                >
                  0
                </button>
                <button 
                  type="button" 
                  className="keypad-btn action-btn back"
                  onClick={handleKeypadBackspace}
                  disabled={loading}
                >
                  <MdBackspace style={{ fontSize: '18px' }} />
                </button>
              </div>

              <button 
                type="submit" 
                className="gradient-btn submit-btn"
                disabled={loading}
              >
                {loading ? 'Authorizing PIN...' : 'Secure Login'}
              </button>
            </form>

            <div className="register-prompt">
              New to Apex? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Open account here</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Login;
