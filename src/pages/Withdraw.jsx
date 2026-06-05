import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdOutlineArrowDownward } from 'react-icons/md';
import useBank from '../hooks/useBank';
import useAuth from '../hooks/useAuth';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';

const Withdraw = () => {
  const { withdraw } = useBank();
  const { userData } = useAuth();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid withdrawal amount.');
      return;
    }

    if (parsedAmount % 100 !== 0) {
      toast.error('ATM withdrawals must be in multiples of ₹100.');
      return;
    }

    if (userData && userData.balance < parsedAmount) {
      toast.error('Insufficient balance to complete this transaction.');
      return;
    }

    if (parsedAmount > 20000) {
      toast.error('Maximum single withdrawal limit via ATM is ₹20,000.');
      return;
    }

    setLoading(true);
    try {
      const newBal = await withdraw(parsedAmount);
      toast.success(`Successfully withdrew ${formatCurrency(parsedAmount)}!`);
      setAmount('');
    } catch (error) {
      console.error('Withdrawal error:', error);
      toast.error(error.message || 'Withdrawal failed. Please check your inputs.');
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

      {loading && <Loader message="Dispensing cash and updating balance ledger..." />}

      <motion.div 
        className="transaction-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="transaction-header">
          <div style={{ color: 'var(--danger)', fontSize: '42px', marginBottom: '8px' }}>
            <MdOutlineArrowDownward style={{ display: 'inline-block' }} />
          </div>
          <h2>Withdraw Cash</h2>
          <p>Retrieve physical currency instantly from the ATM terminal</p>
        </div>

        <div className="current-balance-badge">
          <span>Available Balance</span>
          <span>{formatCurrency(userData?.balance || 0)}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>
              Amount to Withdraw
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
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              * Limit per transaction is ₹20,000. Must be a multiple of ₹100.
            </p>
          </div>

          <button 
            type="submit" 
            className="gradient-btn" 
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
            disabled={loading}
          >
            Confirm Withdrawal
          </button>
        </form>
      </motion.div>
    </>
  );
};

export default Withdraw;
