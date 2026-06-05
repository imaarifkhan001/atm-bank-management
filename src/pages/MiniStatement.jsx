import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MdSearch, MdFilterList, MdArrowDownward, MdArrowUpward } from 'react-icons/md';
import useBank from '../hooks/useBank';
import { formatCurrency, formatDate, formatTime } from '../utils/helpers';
import Skeleton from '../components/Skeleton';

const MiniStatement = () => {
  const { transactions, loadingTransactions } = useBank();
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all', 'credit', 'debit'
  const [sortBy, setSortBy] = useState('date_desc'); // 'date_desc', 'date_asc', 'amount_desc', 'amount_asc'

  // Apply filters, search and sorting
  useEffect(() => {
    let result = [...transactions];

    // 1. Filter by transaction type
    if (typeFilter !== 'all') {
      result = result.filter((tx) => {
        const isCredit = tx.type === 'deposit' || tx.type === 'transfer_received';
        return typeFilter === 'credit' ? isCredit : !isCredit;
      });
    }

    // 2. Search term
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter((tx) => {
        const typeStr = tx.type.replace('_', ' ').toLowerCase();
        const descStr = tx.description ? tx.description.toLowerCase() : '';
        const amtStr = tx.amount.toString();
        const dateStr = formatDate(tx.timestamp).toLowerCase();
        return typeStr.includes(term) || descStr.includes(term) || amtStr.includes(term) || dateStr.includes(term);
      });
    }

    // 3. Sorting
    result.sort((a, b) => {
      const timeA = a.timestamp?.toDate ? a.timestamp.toDate().getTime() : 0;
      const timeB = b.timestamp?.toDate ? b.timestamp.toDate().getTime() : 0;

      switch (sortBy) {
        case 'date_asc':
          return timeA - timeB;
        case 'amount_desc':
          return b.amount - a.amount;
        case 'amount_asc':
          return a.amount - b.amount;
        case 'date_desc':
        default:
          return timeB - timeA;
      }
    });

    setFilteredTransactions(result);
  }, [transactions, searchTerm, typeFilter, sortBy]);

  return (
    <>
      <style>
        {`
          .statement-controls {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 16px;
            margin-bottom: 24px;
          }

          @media (max-width: 768px) {
            .statement-controls {
              grid-template-columns: 1fr;
            }
          }

          .search-input-wrapper {
            position: relative;
            display: flex;
            align-items: center;
          }

          .search-input-wrapper svg {
            position: absolute;
            left: 16px;
            font-size: 20px;
            color: var(--text-tertiary);
          }

          .search-input-wrapper input {
            width: 100%;
            padding: 12px 16px 12px 48px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-glass);
            color: var(--text-primary);
            font-size: 15px;
          }

          .filter-select {
            padding: 12px 16px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-glass);
            color: var(--text-primary);
            font-size: 15px;
            cursor: pointer;
          }

          .statement-table-wrapper {
            width: 100%;
            overflow-x: auto;
          }

          .statement-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
          }

          .statement-table th {
            padding: 18px 20px;
            font-weight: 600;
            font-size: 14px;
            color: var(--text-secondary);
            border-bottom: 2px solid var(--border-glass);
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .statement-table td {
            padding: 18px 20px;
            font-size: 15px;
            border-bottom: 1px solid var(--border-glass);
          }

          .statement-table tr:last-child td {
            border-bottom: none;
          }

          .statement-table tr {
            transition: background var(--transition-fast);
          }

          .statement-table tbody tr:hover {
            background: var(--bg-tertiary);
          }

          .badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
          }

          .badge.credit {
            background: var(--success-light);
            color: var(--success);
          }

          .badge.debit {
            background: var(--danger-light);
            color: var(--danger);
          }
        `}
      </style>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Controls Panel */}
        <div className="statement-controls">
          {/* Search */}
          <div className="search-input-wrapper">
            <MdSearch />
            <input 
              type="text" 
              placeholder="Search by amount, type, date, desc..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Type Filter */}
          <select 
            className="filter-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Transactions</option>
            <option value="credit">Credits (Deposits & Inward Transfers)</option>
            <option value="debit">Debits (Withdrawals & Outward Transfers)</option>
          </select>

          {/* Sorting */}
          <select 
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date_desc">Date (Newest First)</option>
            <option value="date_asc">Date (Oldest First)</option>
            <option value="amount_desc">Amount (High to Low)</option>
            <option value="amount_asc">Amount (Low to High)</option>
          </select>
        </div>

        {/* Ledger Panel */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          {loadingTransactions ? (
            <Skeleton type="table" />
          ) : filteredTransactions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
              No transactions found matching your search.
            </div>
          ) : (
            <div className="statement-table-wrapper custom-scrollbar">
              <table className="statement-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((tx) => {
                    const isCredit = tx.type === 'deposit' || tx.type === 'transfer_received';
                    
                    return (
                      <tr key={tx.id}>
                        <td>{formatDate(tx.timestamp)}</td>
                        <td>{formatTime(tx.timestamp)}</td>
                        <td>
                          <span className={`badge ${isCredit ? 'credit' : 'debit'}`}>
                            {tx.type === 'deposit' && 'Credit'}
                            {tx.type === 'withdraw' && 'Debit'}
                            {tx.type === 'fast_cash' && 'Debit'}
                            {tx.type === 'transfer_sent' && 'Transfer Out'}
                            {tx.type === 'transfer_received' && 'Transfer In'}
                          </span>
                        </td>
                        <td style={{ color: 'var(--text-secondary)', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {tx.description}
                        </td>
                        <td style={{ fontWeight: '700', color: isCredit ? 'var(--success)' : 'var(--danger)' }}>
                          {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                        </td>
                        <td style={{ fontWeight: '600' }}>
                          {formatCurrency(tx.remainingBalance)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MiniStatement;
