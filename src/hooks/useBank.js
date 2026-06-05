import { useContext } from 'react';
import { BankContext } from '../context/BankContext';

export const useBank = () => {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBank must be used within a BankProvider');
  }
  return context;
};
export default useBank;
