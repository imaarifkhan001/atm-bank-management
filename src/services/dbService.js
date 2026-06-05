import { 
  db 
} from '../firebase/config';
import { 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  runTransaction,
  serverTimestamp,
  addDoc
} from 'firebase/firestore';

/**
 * Checks if an account number is already in use.
 */
export const isAccountNumberTaken = async (accountNumber) => {
  const q = query(collection(db, 'users'), where('accountNumber', '==', accountNumber));
  const querySnapshot = await getDocs(q);
  return !querySnapshot.empty;
};

/**
 * Creates user and profile records in Firestore.
 */
export const createUserRecords = async (uid, accountNumber, pin, fullName, email, phone, personalDetails, additionalDetails) => {
  // 1. Create User Document
  const userRef = doc(db, 'users', uid);
  const userData = {
    uid,
    accountNumber,
    pin,
    fullName,
    email,
    phone,
    balance: 5000, // Initial minimum balance of ₹5,000 for demonstration
    createdAt: serverTimestamp()
  };
  await setDoc(userRef, userData);

  // 2. Create Profile Document
  const profileRef = doc(db, 'profiles', uid);
  const profileData = {
    accountNumber,
    fatherName: personalDetails.fatherName,
    dob: personalDetails.dob,
    gender: personalDetails.gender,
    address: personalDetails.address,
    city: personalDetails.city,
    state: personalDetails.state,
    pincode: personalDetails.pincode,
    occupation: additionalDetails.occupation,
    income: additionalDetails.income,
    education: additionalDetails.education,
    category: additionalDetails.category,
    seniorCitizen: additionalDetails.seniorCitizen === 'Yes',
    existingAccount: additionalDetails.existingAccount,
    updatedAt: serverTimestamp()
  };
  await setDoc(profileRef, profileData);

  // 3. Create initial transaction log (Opening balance)
  const transactionRef = collection(db, 'transactions');
  await addDoc(transactionRef, {
    accountNumber,
    type: 'deposit',
    amount: 5000,
    remainingBalance: 5000,
    timestamp: serverTimestamp(),
    description: 'Account opened with initial deposit'
  });

  return { userData, profileData };
};

/**
 * Fetch a user document by their unique account number.
 */
export const getUserByAccountNumber = async (accountNumber) => {
  const q = query(collection(db, 'users'), where('accountNumber', '==', accountNumber));
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  
  const docSnap = querySnapshot.docs[0];
  return { id: docSnap.id, ...docSnap.data() };
};

/**
 * Perform a deposit.
 */
export const depositAmount = async (uid, accountNumber, amount) => {
  if (amount <= 0) throw new Error('Deposit amount must be greater than zero');
  
  const userDocRef = doc(db, 'users', uid);
  
  return await runTransaction(db, async (transaction) => {
    const userDoc = await transaction.get(userDocRef);
    if (!userDoc.exists()) {
      throw new Error('User account not found');
    }
    
    const currentBalance = userDoc.data().balance || 0;
    const newBalance = currentBalance + amount;
    
    // Update user balance
    transaction.update(userDocRef, { balance: newBalance });
    
    // Create transaction log
    const transRef = doc(collection(db, 'transactions'));
    transaction.set(transRef, {
      accountNumber,
      type: 'deposit',
      amount,
      remainingBalance: newBalance,
      timestamp: serverTimestamp(),
      description: `Deposited ${amount} via ATM`
    });
    
    return newBalance;
  });
};

/**
 * Perform a withdrawal (including Fast Cash).
 */
export const withdrawAmount = async (uid, accountNumber, amount, type = 'withdraw') => {
  if (amount <= 0) throw new Error('Withdrawal amount must be greater than zero');
  
  const userDocRef = doc(db, 'users', uid);
  
  return await runTransaction(db, async (transaction) => {
    const userDoc = await transaction.get(userDocRef);
    if (!userDoc.exists()) {
      throw new Error('User account not found');
    }
    
    const currentBalance = userDoc.data().balance || 0;
    if (currentBalance < amount) {
      throw new Error('Insufficient balance in your account');
    }
    
    const newBalance = currentBalance - amount;
    
    // Update user balance
    transaction.update(userDocRef, { balance: newBalance });
    
    // Create transaction log
    const transRef = doc(collection(db, 'transactions'));
    transaction.set(transRef, {
      accountNumber,
      type,
      amount,
      remainingBalance: newBalance,
      timestamp: serverTimestamp(),
      description: type === 'fast_cash' ? `Fast Cash withdrawal of ${amount}` : `Withdrew ${amount} via ATM`
    });
    
    return newBalance;
  });
};

/**
 * Transfer funds securely between two users.
 */
export const transferFunds = async (senderUid, senderAccountNumber, recipientAccountNumber, amount) => {
  if (amount <= 0) throw new Error('Transfer amount must be greater than zero');
  if (senderAccountNumber === recipientAccountNumber) {
    throw new Error('You cannot transfer money to your own account');
  }

  // 1. Find recipient user
  const recipientUser = await getUserByAccountNumber(recipientAccountNumber);
  if (!recipientUser) {
    throw new Error('Recipient account number does not exist');
  }

  const senderDocRef = doc(db, 'users', senderUid);
  const recipientDocRef = doc(db, 'users', recipientUser.uid);

  return await runTransaction(db, async (transaction) => {
    const senderDoc = await transaction.get(senderDocRef);
    const recipientDoc = await transaction.get(recipientDocRef);

    if (!senderDoc.exists()) throw new Error('Sender account details not found');
    if (!recipientDoc.exists()) throw new Error('Recipient account details not found');

    const senderBalance = senderDoc.data().balance || 0;
    if (senderBalance < amount) {
      throw new Error('Insufficient balance for this transfer');
    }

    const newSenderBalance = senderBalance - amount;
    const newRecipientBalance = (recipientDoc.data().balance || 0) + amount;

    // Update balances
    transaction.update(senderDocRef, { balance: newSenderBalance });
    transaction.update(recipientDocRef, { balance: newRecipientBalance });

    // Save transactions
    const senderTransRef = doc(collection(db, 'transactions'));
    transaction.set(senderTransRef, {
      accountNumber: senderAccountNumber,
      type: 'transfer_sent',
      amount,
      remainingBalance: newSenderBalance,
      recipientAccount: recipientAccountNumber,
      timestamp: serverTimestamp(),
      description: `Transferred funds to Account: ${recipientAccountNumber}`
    });

    const recipientTransRef = doc(collection(db, 'transactions'));
    transaction.set(recipientTransRef, {
      accountNumber: recipientAccountNumber,
      type: 'transfer_received',
      amount,
      remainingBalance: newRecipientBalance,
      senderAccount: senderAccountNumber,
      timestamp: serverTimestamp(),
      description: `Received funds from Account: ${senderAccountNumber}`
    });

    return newSenderBalance;
  });
};

/**
 * Update user PIN in Firestore.
 */
export const updateUserPinInFirestore = async (uid, newPin) => {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, { pin: newPin }, { merge: true });
};

/**
 * Update user profile details in Firestore.
 */
export const updateUserProfile = async (uid, profileData) => {
  const profileRef = doc(db, 'profiles', uid);
  const updateData = {
    fatherName: profileData.fatherName,
    dob: profileData.dob,
    gender: profileData.gender,
    address: profileData.address,
    city: profileData.city,
    state: profileData.state,
    pincode: profileData.pincode,
    occupation: profileData.occupation,
    income: profileData.income,
    education: profileData.education,
    category: profileData.category,
    seniorCitizen: profileData.seniorCitizen,
    existingAccount: profileData.existingAccount,
    updatedAt: serverTimestamp()
  };
  await setDoc(profileRef, updateData, { merge: true });

  // If name was updated, we need to update users collection as well
  if (profileData.fullName) {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, { fullName: profileData.fullName }, { merge: true });
  }
};

/**
 * Fetch profile details for a user.
 */
export const getUserProfile = async (uid) => {
  const profileRef = doc(db, 'profiles', uid);
  const profileSnap = await getDoc(profileRef);
  if (!profileSnap.exists()) return null;
  return profileSnap.data();
};

/**
 * Fetch all transaction records for an account number.
 */
export const getTransactionHistory = async (accountNumber) => {
  const q = query(
    collection(db, 'transactions'),
    where('accountNumber', '==', accountNumber)
  );
  
  const querySnapshot = await getDocs(q);
  const transactions = [];
  querySnapshot.forEach((doc) => {
    transactions.push({ id: doc.id, ...doc.data() });
  });
  
  // Sort in memory to avoid requiring Firestore composite indexes
  transactions.sort((a, b) => {
    const timeA = a.timestamp ? (a.timestamp.seconds || a.timestamp.toDate?.().getTime() || 0) : 0;
    const timeB = b.timestamp ? (b.timestamp.seconds || b.timestamp.toDate?.().getTime() || 0) : 0;
    return timeB - timeA; // Newest first
  });
  
  return transactions;
};
