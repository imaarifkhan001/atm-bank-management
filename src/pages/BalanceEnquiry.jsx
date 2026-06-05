import React from 'react';
import { motion } from 'framer-motion';
import { MdWifi } from 'react-icons/md';
import useAuth from '../hooks/useAuth';
import { formatCurrency, formatDate } from '../utils/helpers';

const BalanceEnquiry = () => {
  const { userData } = useAuth();

  return (
    <>
      <style>
        {`
          .balance-card-container {
            max-width: 600px;
            margin: 40px auto;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .credit-card {
            width: 100%;
            max-width: 480px;
            height: 280px;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            border-radius: var(--border-radius-lg);
            padding: 30px;
            color: #ffffff;
            position: relative;
            overflow: hidden;
            box-shadow: 0 30px 60px -15px rgba(0,0,0,0.3);
            border: 1px solid rgba(255,255,255,0.08);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .card-glow-overlay {
            position: absolute;
            width: 400px;
            height: 400px;
            top: -200px;
            right: -200px;
            background: radial-gradient(circle, rgba(37,99,235,0.2) 0%, rgba(13,148,136,0.1) 70%, transparent 100%);
            border-radius: 50%;
            pointer-events: none;
          }

          .card-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
          }

          .bank-brand {
            font-size: 20px;
            font-weight: 800;
            letter-spacing: 0.5px;
          }

          .card-chip-row {
            display: flex;
            align-items: center;
            gap: 16px;
            margin-top: 24px;
          }

          .gold-chip {
            width: 50px;
            height: 38px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            border-radius: 8px;
            box-shadow: inset 0 1px 2px rgba(255,255,255,0.3);
          }

          .contactless-icon {
            font-size: 24px;
            color: rgba(255, 255, 255, 0.65);
            transform: rotate(90deg);
          }

          .card-balance-block {
            margin: 20px 0;
          }

          .balance-lbl {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            color: var(--text-tertiary);
            margin-bottom: 6px;
          }

          .balance-val {
            font-size: 36px;
            font-weight: 700;
            font-family: var(--font-primary);
          }

          .card-bottom {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
          }

          .holder-info h4 {
            font-size: 15px;
            font-weight: 600;
            letter-spacing: 1px;
            text-transform: uppercase;
          }
          
          .holder-info span {
            font-size: 11px;
            color: var(--text-tertiary);
            font-family: var(--font-secondary);
          }

          .card-network {
            font-style: italic;
            font-weight: 700;
            font-size: 18px;
            letter-spacing: 0.5px;
          }

          /* Details panel below card */
          .balance-details-panel {
            width: 100%;
            max-width: 480px;
            margin-top: 30px;
            padding: 24px;
          }

          .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid var(--border-glass);
            font-size: 15px;
          }

          .detail-row:last-child {
            border-bottom: none;
          }

          .detail-row span:first-child {
            color: var(--text-secondary);
            font-weight: 500;
          }

          .detail-row span:last-child {
            font-weight: 600;
            color: var(--text-primary);
          }
        `}
      </style>

      <div className="balance-card-container">
        {/* Virtual 3D Glassmorphic Card */}
        <motion.div 
          className="credit-card"
          whileHover={{ scale: 1.02, rotateX: 5, rotateY: -5 }}
          transition={{ duration: 0.3 }}
          style={{ perspective: 1000 }}
        >
          <div className="card-glow-overlay"></div>
          
          <div className="card-top">
            <div className="bank-brand">
              <span style={{ color: 'var(--primary)' }}>APEX</span>
              <span style={{ fontWeight: '400' }}>BANK</span>
            </div>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.3)', padding: '2px 8px', borderRadius: '4px' }}>
              DEBIT
            </span>
          </div>

          <div className="card-chip-row">
            <div className="gold-chip"></div>
            <MdWifi className="contactless-icon" />
          </div>

          <div className="card-balance-block">
            <div className="balance-lbl">Available Balance</div>
            <div className="balance-val">{formatCurrency(userData?.balance || 0)}</div>
          </div>

          <div className="card-bottom">
            <div className="holder-info">
              <h4>{userData?.fullName}</h4>
              <span>Acc: {userData?.accountNumber}</span>
            </div>
            <div className="card-network">
              VISA
            </div>
          </div>
        </motion.div>

        {/* Detailed Account Slip */}
        <div className="balance-details-panel glass-panel">
          <div className="detail-row">
            <span>Customer Name</span>
            <span>{userData?.fullName}</span>
          </div>
          <div className="detail-row">
            <span>Registered Account</span>
            <span>{userData?.accountNumber}</span>
          </div>
          <div className="detail-row">
            <span>Current Balance</span>
            <span style={{ color: 'var(--success)' }}>{formatCurrency(userData?.balance || 0)}</span>
          </div>
          <div className="detail-row">
            <span>Registered Email</span>
            <span>{userData?.email}</span>
          </div>
          <div className="detail-row">
            <span>Registered Phone</span>
            <span>{userData?.phone}</span>
          </div>
          <div className="detail-row">
            <span>Last Updated</span>
            <span>{userData?.createdAt ? formatDate(userData.createdAt) : 'Today'}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default BalanceEnquiry;
