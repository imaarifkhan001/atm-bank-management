import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdSwapHoriz, MdCheck, MdErrorOutline } from 'react-icons/md';
import useBank from '../hooks/useBank';
import useAuth from '../hooks/useAuth';
import { getUserByAccountNumber } from '../services/dbService';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';

const Transfer = () => {
  const { transfer } = useBank();
  const { userData } = useAuth();
  const [recipientAcc, setRecipientAcc] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [verifyingRecipient, setVerifyingRecipient] = useState(false);
  const [recipientError, setRecipientError] = useState('');
  
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto verify recipient when 10 digits are typed
  useEffect(() => {
    if (recipientAcc.length === 10) {
      verifyRecipientCode();
    } else {
      setRecipientName('');
      setRecipientError('');
    }
  }, [recipientAcc]);

  const verifyRecipientCode = async () => {
    if (recipientAcc === userData.accountNumber) {
      setRecipientError('You cannot transfer money to your own account.');
      setRecipientName('');
      return;
    }

    setVerifyingRecipient(true);
    setRecipientError('');
    try {
      const recipient = await getUserByAccountNumber(recipientAcc);
      if (recipient) {
        setRecipientName(recipient.fullName);
        setRecipientError('');
      } else {
        setRecipientError('Account number not found.');
        setRecipientName('');
      }
    } catch (error) {
      console.error('Error verifying recipient:', error);
      setRecipientError('Verification failed. Try again.');
      setRecipientName('');
    } finally {
      setVerifyingRecipient(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);

    if (recipientAcc.length !== 10) {
      toast.error('Recipient account number must be exactly 10 digits.');
      return;
    }

    if (!recipientName) {
      toast.error('Please verify the recipient details first.');
      return;
    }

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid transfer amount.');
      return;
    }

    if (userData && userData.balance < parsedAmount) {
      toast.error('Insufficient balance to complete this transfer.');
      return;
    }

    setLoading(true);
    try {
      await transfer(recipientAcc, parsedAmount);
      toast.success(`Successfully transferred ${formatCurrency(parsedAmount)} to ${recipientName}!`);
      setRecipientAcc('');
      setAmount('');
      setRecipientName('');
    } catch (error) {
      console.error('Transfer error:', error);
      toast.error(error.message || 'Fund transfer failed.');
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

          .recipient-status-box {
            margin-top: 8px;
            padding: 10px 14px;
            border-radius: var(--border-radius-sm);
            font-size: 14px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .recipient-status-box.success {
            background: var(--success-light);
            color: var(--success);
            border: 1px solid rgba(16, 185, 129, 0.15);
          }

          .recipient-status-box.error {
            background: var(--danger-light);
            color: var(--danger);
            border: 1px solid rgba(239, 68, 68, 0.15);
          }
        `}
      </style>

      {loading && <Loader message="Authorizing secure handshake and transferring funds..." />}

      <motion.div 
        className="transaction-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="transaction-header">
          <div style={{ color: 'var(--accent)', fontSize: '42px', marginBottom: '8px' }}>
            <MdSwapHoriz style={{ display: 'inline-block' }} />
          </div>
          <h2>Fund Transfer</h2>
          <p>Transfer money instantly to another active bank account</p>
        </div>

        <div className="current-balance-badge" style={{
          background: 'var(--bg-tertiary)',
          borderRadius: 'var(--border-radius-md)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid var(--border-glass)',
          marginBottom: '24px'
        }}>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '500' }}>Sender Balance</span>
          <span style={{ fontSize: '16px', fontWeight: '700' }}>{formatCurrency(userData?.balance || 0)}</span>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Recipient Account Number */}
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>
              Recipient Account Number
            </label>
            <input 
              type="text" 
              value={recipientAcc}
              onChange={(e) => setRecipientAcc(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit account number"
              maxLength="10"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid var(--border-glass)',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                fontSize: '15px'
              }}
            />

            {verifyingRecipient && (
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }} className="skeleton">
                Verifying recipient account in Firestore...
              </div>
            )}

            {recipientName && (
              <div className="recipient-status-box success">
                <MdCheck />
                <span>Recipient: <strong>{recipientName}</strong></span>
              </div>
            )}

            {recipientError && (
              <div className="recipient-status-box error">
                <MdErrorOutline />
                <span>{recipientError}</span>
              </div>
            )}
          </div>

          {/* Amount */}
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>
              Amount to Transfer
            </label>
            <div className="input-amount-wrapper" style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{
                position: 'absolute',
                left: '16px',
                fontSize: '22px',
                fontWeight: '700',
                color: 'var(--text-secondary)'
              }}>₹</span>
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder="0.00"
                min="1"
                disabled={loading || !recipientName}
                style={{
                  width: '100%',
                  padding: '16px 16px 16px 40px',
                  borderRadius: 'var(--border-radius-md)',
                  border: '1px solid var(--border-glass)',
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  fontSize: '20px',
                  fontWeight: '700'
                }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="gradient-btn" 
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
            disabled={loading || !recipientName || !amount}
          >
            Initiate Transfer
          </button>
        </form>
      </motion.div>
    </>
  );
};

export default Transfer;
