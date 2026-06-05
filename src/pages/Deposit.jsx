import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdOutlineArrowUpward } from 'react-icons/md';
import useBank from '../hooks/useBank';
import useAuth from '../hooks/useAuth';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';

const Deposit = () => {
  const { deposit } = useBank();
  const { userData } = useAuth();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid deposit amount greater than zero.');
      return;
    }

    if (parsedAmount > 1000000) {
      toast.error('Maximum deposit per transaction via ATM is ₹1,000,000.');
      return;
    }

    setLoading(true);
    try {
      const newBal = await deposit(parsedAmount);
      toast.success(`Successfully deposited ${formatCurrency(parsedAmount)}!`);
      setAmount('');
    } catch (error) {
      console.error('Deposit error:', error);
      toast.error(error.message || 'Deposit failed. Please try again.');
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

          .current-balance-badge {
            background: var(--bg-tertiary);
            border-radius: var(--border-radius-md);
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 24px;
            border: 1px solid var(--border-glass);
          }

          .current-balance-badge span:first-child {
            font-size: 14px;
            color: var(--text-secondary);
            font-weight: 500;
          }

          .current-balance-badge span:last-child {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
          }

          .input-amount-wrapper {
            position: relative;
            display: flex;
            align-items: center;
            margin-bottom: 24px;
          }

          .input-amount-wrapper span {
            position: absolute;
            left: 16px;
            font-size: 22px;
            font-weight: 700;
            color: var(--text-secondary);
          }

          .input-amount-wrapper input {
            width: 100%;
            padding: 16px 16px 16px 40px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 20px;
            font-weight: 700;
            transition: all var(--transition-fast);
          }

          .input-amount-wrapper input:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-glow);
            background: var(--bg-secondary);
          }
        `}
      </style>

      {loading && <Loader message="Updating ledger and processing deposit..." />}

      <motion.div 
        className="transaction-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="transaction-header">
          <div style={{ color: 'var(--success)', fontSize: '42px', marginBottom: '8px' }}>
            <MdOutlineArrowUpward style={{ display: 'inline-block' }} />
          </div>
          <h2>Deposit Funds</h2>
          <p>Credit funds instantly to your active account ledger</p>
        </div>

        <div className="current-balance-badge">
          <span>Active Balance</span>
          <span>{formatCurrency(userData?.balance || 0)}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>
              Amount to Deposit
            </label>
            <div className="input-amount-wrapper">
              <span>₹</span>
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder="0.00"
                min="100"
                step="100"
                disabled={loading}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="gradient-btn" 
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
            disabled={loading}
          >
            Confirm Deposit
          </button>
        </form>
      </motion.div>
    </>
  );
};

export default Deposit;
