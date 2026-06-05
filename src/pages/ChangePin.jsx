import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdVpnKey, MdLockOutline } from 'react-icons/md';
import useAuth from '../hooks/useAuth';
import Loader from '../components/Loader';

const ChangePin = () => {
  const { changePin } = useAuth();
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (currentPin.length !== 4 || newPin.length !== 4 || confirmPin.length !== 4) {
      toast.error('All PIN fields must be exactly 4 digits.');
      return;
    }

    if (newPin !== confirmPin) {
      toast.error('New PIN and Confirm PIN details do not match.');
      return;
    }

    if (currentPin === newPin) {
      toast.error('New PIN cannot be the same as your current PIN.');
      return;
    }

    setLoading(true);
    try {
      await changePin(currentPin, newPin);
      toast.success('ATM PIN updated successfully!');
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
    } catch (error) {
      console.error('PIN change error:', error);
      toast.error(error.message || 'Failed to update PIN. Ensure your current PIN is correct.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .transaction-card {
            max-width: 500px;
            margin: 40px auto;
            padding: 40px;
            position: relative;
          }

          .transaction-header {
            text-align: center;
            margin-bottom: 30px;
          }

          .transaction-header h2 {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 8px;
          }

          .transaction-header p {
            color: var(--text-secondary);
            font-size: 14px;
          }

          .pin-input-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 20px;
          }

          .pin-input-group label {
            font-size: 13px;
            font-weight: 600;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .pin-field {
            width: 100%;
            padding: 12px 16px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 16px;
            font-family: var(--font-secondary);
            letter-spacing: 4px;
            font-weight: bold;
            transition: all var(--transition-fast);
          }

          .pin-field:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-glow);
            background: var(--bg-secondary);
          }
        `}
      </style>

      {loading && <Loader message="Validating credentials and changing ATM PIN..." />}

      <motion.div 
        className="transaction-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="transaction-header">
          <div style={{ color: 'var(--primary)', fontSize: '42px', marginBottom: '8px' }}>
            <MdLockOutline style={{ display: 'inline-block' }} />
          </div>
          <h2>Change ATM PIN</h2>
          <p>Update your 4-digit ATM authentication security code</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Current PIN */}
          <div className="pin-input-group">
            <label>Current PIN</label>
            <input 
              type="password"
              value={currentPin}
              onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="••••"
              maxLength="4"
              className="pin-field"
              disabled={loading}
            />
          </div>

          {/* New PIN */}
          <div className="pin-input-group">
            <label>New PIN</label>
            <input 
              type="password"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="••••"
              maxLength="4"
              className="pin-field"
              disabled={loading}
            />
          </div>

          {/* Confirm PIN */}
          <div className="pin-input-group" style={{ marginBottom: '28px' }}>
            <label>Confirm New PIN</label>
            <input 
              type="password"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="••••"
              maxLength="4"
              className="pin-field"
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="gradient-btn" 
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
            disabled={loading}
          >
            Update ATM PIN
          </button>
        </form>
      </motion.div>
    </>
  );
};

export default ChangePin;
