import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  updatePassword as firebaseUpdatePassword
} from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { createUserRecords, isAccountNumberTaken } from '../services/dbService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Settings for auto-logout
  const [autoLogoutEnabled, setAutoLogoutEnabled] = useState(() => {
    const val = localStorage.getItem('auto_logout_enabled');
    return val !== null ? val === 'true' : true;
  });
  const [idleTimeoutMins, setIdleTimeoutMins] = useState(() => {
    const val = localStorage.getItem('idle_timeout_mins');
    return val ? parseInt(val, 10) : 5; // default 5 minutes
  });

  const idleTimerRef = useRef(null);
  const userSnapshotUnsubscribe = useRef(null);

  // Sync settings to localStorage
  useEffect(() => {
    localStorage.setItem('auto_logout_enabled', autoLogoutEnabled.toString());
  }, [autoLogoutEnabled]);

  useEffect(() => {
    localStorage.setItem('idle_timeout_mins', idleTimeoutMins.toString());
  }, [idleTimeoutMins]);

  // Sign out method
  const logout = useCallback(async () => {
    if (userSnapshotUnsubscribe.current) {
      userSnapshotUnsubscribe.current();
      userSnapshotUnsubscribe.current = null;
    }
    await firebaseSignOut(auth);
    setUserData(null);
    setCurrentUser(null);
  }, []);

  // Set up auto-logout listeners
  useEffect(() => {
    if (!currentUser || !autoLogoutEnabled) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      return;
    }

    const resetTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      
      const timeoutMs = idleTimeoutMins * 60 * 1000;
      idleTimerRef.current = setTimeout(() => {
        logout();
        // Custom event so views can trigger visual alert/toast
        window.dispatchEvent(new Event('session-expired'));
      }, timeoutMs);
    };

    // Events to monitor for activity
    const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
    activityEvents.forEach(event => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer(); // Initialize timer

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      activityEvents.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [currentUser, autoLogoutEnabled, idleTimeoutMins, logout]);

  // Listen for Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        // Setup real-time listener to user data in Firestore
        const userDocRef = doc(db, 'users', user.uid);
        
        userSnapshotUnsubscribe.current = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          }
          setLoading(false);
        }, (error) => {
          console.error("Error listening to user doc: ", error);
          setLoading(false);
        });
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribe();
      if (userSnapshotUnsubscribe.current) {
        userSnapshotUnsubscribe.current();
      }
    };
  }, []);

  /**
   * Log in user using Account Number and PIN
   */
  const login = async (accountNumber, pin) => {
    // Generate mapped email
    const email = `${accountNumber}@apexbank.com`;
    const password = `pin_${pin}`;
    
    // Attempt Firebase authentication sign in
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  };

  /**
   * Register a new user
   */
  const register = async (accountNumber, pin, personalDetails, additionalDetails) => {
    const email = `${accountNumber}@apexbank.com`;
    const password = `pin_${pin}`;

    // 1. Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. Create records in Firestore
    await createUserRecords(
      user.uid,
      accountNumber,
      pin,
      personalDetails.fullName,
      personalDetails.email,
      personalDetails.phone,
      personalDetails,
      additionalDetails
    );

    return user;
  };

  /**
   * Change user PIN
   */
  const changePin = async (currentPin, newPin) => {
    if (!currentUser || !userData) throw new Error('No user is currently logged in');
    if (userData.pin !== currentPin) throw new Error('Current PIN is incorrect');

    const newPassword = `pin_${newPin}`;

    // 1. Update password in Firebase Auth
    await firebaseUpdatePassword(auth.currentUser, newPassword);

    // 2. Update PIN in Firestore users collection
    const userDocRef = doc(db, 'users', currentUser.uid);
    await setDoc(userDocRef, { pin: newPin }, { merge: true });
    
    return true;
  };

  const value = {
    currentUser,
    userData,
    loading,
    login,
    register,
    logout,
    changePin,
    autoLogoutEnabled,
    setAutoLogoutEnabled,
    idleTimeoutMins,
    setIdleTimeoutMins
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
