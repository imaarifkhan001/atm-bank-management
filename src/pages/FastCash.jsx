import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdFlashOn } from 'react-icons/md';
import useBank from '../hooks/useBank';
import useAuth from '../hooks/useAuth';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';

const FastCash = () => {
  const { fastCash } = useBank();
  const { userData } = useAuth();
  const [loading, setLoading] = useState(false);

  const fastCashAmounts = [500, 1000, 2000, 5000, 10000];

  const handleFastCashWithdraw = async (amount) => {
    if (userData && userData.balance < amount) {
      toast.error(`Insufficient balance to withdraw ${formatCurrency(amount)}.`);
      return;
    }

    setLoading(true);
    try {
      await fastCash(amount);
      toast.success(`Successfully withdrew ${formatCurrency(amount)} instantly!`);
    } catch (error) {
      console.error('Fast Cash error:', error);
      toast.error(error.message || 'Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .fastcash-card {
            max-width: 600px;
            margin: 40px auto;
            padding: 40px;
            text-align: center;
          }

          .fastcash-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-top: 30px;
          }

          @media (max-width: 576px) {
            .fastcash-grid {
              grid-template-columns: 1fr;
            }
          }

          .fastcash-btn {
            background: var(--bg-glass);
            border: 1px solid var(--border-glass);
            color: var(--text-primary);
            border-radius: var(--border-radius-lg);
            padding: 24px;
            font-size: 22px;
            font-weight: 800;
            cursor: pointer;
            box-shadow: var(--card-shadow);
            transition: all var(--transition-normal);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }

          .fastcash-btn:hover:not(:disabled) {
            transform: translateY(-4px);
            border-color: var(--primary);
            background: var(--bg-glass-hover);
            box-shadow: var(--card-shadow-hover);
          }

          .fastcash-btn span:last-child {
            font-size: 13px;
            font-weight: 500;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .fastcash-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        `}
      </style>

      {loading && <Loader message="Dispensing fast cash. Please wait..." />}

      <motion.div 
        className="fastcash-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div style={{ color: 'var(--primary)', fontSize: '46px', marginBottom: '8px' }}>
          <MdFlashOn style={{ display: 'inline-block' }} />
        </div>
        
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Fast Cash ATM</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          One-click withdrawal options for immediate cash dispensing
        </p>

        <div className="current-balance-badge" style={{
          background: 'var(--bg-tertiary)',
          borderRadius: 'var(--border-radius-md)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid var(--border-glass)',
          marginBottom: '30px'
        }}>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '500' }}>Active Account Balance</span>
          <span style={{ fontSize: '16px', fontWeight: '700' }}>{formatCurrency(userData?.balance || 0)}</span>
        </div>

        <div className="fastcash-grid">
          {fastCashAmounts.map((amt) => (
            <button
              key={amt}
              className="fastcash-btn"
              onClick={() => handleFastCashWithdraw(amt)}
              disabled={loading}
            >
              <span>{formatCurrency(amt).split('.')[0]}</span>
              <span>Withdraw Instant</span>
            </button>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default FastCash;
