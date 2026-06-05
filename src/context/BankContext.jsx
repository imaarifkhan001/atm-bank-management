import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { 
  depositAmount, 
  withdrawAmount, 
  transferFunds, 
  updateUserProfile,
  getUserProfile,
  getTransactionHistory
} from '../services/dbService';

export const BankContext = createContext();

export const BankProvider = ({ children }) => {
  const { currentUser, userData } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [profileDetails, setProfileDetails] = useState(null);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [stats, setStats] = useState({
    totalDeposits: 0,
    totalWithdrawals: 0,
    totalTransfers: 0,
  });

  // Fetch transactions and profile details when userData changes
  useEffect(() => {
    if (!currentUser || !userData) {
      setTransactions([]);
      setProfileDetails(null);
      setStats({
        totalDeposits: 0,
        totalWithdrawals: 0,
        totalTransfers: 0,
      });
      return;
    }

    const loadBankData = async () => {
      setLoadingTransactions(true);
      setLoadingProfile(true);
      try {
        // 1. Fetch transactions
        const history = await getTransactionHistory(userData.accountNumber);
        setTransactions(history);

        // Calculate stats
        let deposits = 0;
        let withdrawals = 0;
        let transfers = 0;

        history.forEach((tx) => {
          if (tx.type === 'deposit') {
            deposits += tx.amount;
          } else if (tx.type === 'withdraw' || tx.type === 'fast_cash') {
            withdrawals += tx.amount;
          } else if (tx.type === 'transfer_sent') {
            transfers += tx.amount;
          }
        });

        setStats({
          totalDeposits: deposits,
          totalWithdrawals: withdrawals,
          totalTransfers: transfers,
        });

        // 2. Fetch profile details
        const profile = await getUserProfile(currentUser.uid);
        setProfileDetails(profile);
      } catch (error) {
        console.error('Error loading banking details:', error);
      } finally {
        setLoadingTransactions(false);
        setLoadingProfile(false);
      }
    };

    loadBankData();
  }, [currentUser, userData]);

  // Force refresh history & stats
  const refreshTransactions = async () => {
    if (!userData) return;
    setLoadingTransactions(true);
    try {
      const history = await getTransactionHistory(userData.accountNumber);
      setTransactions(history);

      let deposits = 0;
      let withdrawals = 0;
      let transfers = 0;

      history.forEach((tx) => {
        if (tx.type === 'deposit') {
          deposits += tx.amount;
        } else if (tx.type === 'withdraw' || tx.type === 'fast_cash') {
          withdrawals += tx.amount;
        } else if (tx.type === 'transfer_sent') {
          transfers += tx.amount;
        }
      });

      setStats({
        totalDeposits: deposits,
        totalWithdrawals: withdrawals,
        totalTransfers: transfers,
      });
    } catch (error) {
      console.error('Error refreshing transactions:', error);
    } finally {
      setLoadingTransactions(false);
    }
  };

  /**
   * Deposit amount action
   */
  const deposit = async (amount) => {
    if (!currentUser || !userData) throw new Error('No account active');
    const newBalance = await depositAmount(currentUser.uid, userData.accountNumber, amount);
    await refreshTransactions();
    return newBalance;
  };

  /**
   * Withdraw amount action
   */
  const withdraw = async (amount) => {
    if (!currentUser || !userData) throw new Error('No account active');
    const newBalance = await withdrawAmount(currentUser.uid, userData.accountNumber, amount);
    await refreshTransactions();
    return newBalance;
  };

  /**
   * Fast cash action
   */
  const fastCash = async (amount) => {
    if (!currentUser || !userData) throw new Error('No account active');
    const newBalance = await withdrawAmount(currentUser.uid, userData.accountNumber, amount, 'fast_cash');
    await refreshTransactions();
    return newBalance;
  };

  /**
   * P2P transfer action
   */
  const transfer = async (recipientAccountNumber, amount) => {
    if (!currentUser || !userData) throw new Error('No account active');
    const newBalance = await transferFunds(currentUser.uid, userData.accountNumber, recipientAccountNumber, amount);
    await refreshTransactions();
    return newBalance;
  };

  /**
   * Update Profile details action
   */
  const updateProfile = async (profileData) => {
    if (!currentUser || !userData) throw new Error('No account active');
    await updateUserProfile(currentUser.uid, profileData);
    
    // Refresh local state profile
    const profile = await getUserProfile(currentUser.uid);
    setProfileDetails(profile);
  };

  return (
    <BankContext.Provider
      value={{
        transactions,
        profileDetails,
        stats,
        loadingTransactions,
        loadingProfile,
        deposit,
        withdraw,
        fastCash,
        transfer,
        updateProfile,
        refreshTransactions,
      }}
    >
      {children}
    </BankContext.Provider>
  );
};
