/**
 * Generates a random 10-digit account number as a string.
 */
export const generateAccountNumber = () => {
  // Generate a number between 1000000000 and 9999999999
  const num = Math.floor(1000000000 + Math.random() * 9000000000);
  return num.toString();
};

/**
 * Generates a random 4-digit PIN as a string.
 */
export const generatePin = () => {
  const pin = Math.floor(1000 + Math.random() * 9000);
  return pin.toString();
};

/**
 * Formats a number to Indian Rupees (INR) format.
 * E.g. 5000 -> ₹5,000.00
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

/**
 * Formats a Firestore Timestamp or Date into a readable string.
 */
export const formatDate = (timestamp) => {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Formats a Firestore Timestamp or Date into a readable time string.
 */
export const formatTime = (timestamp) => {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

/**
 * Copies text to the clipboard.
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
};

/**
 * Standard print action.
 */
export const triggerPrint = () => {
  window.print();
};
