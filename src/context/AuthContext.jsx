import { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import auth from "../firebase/firebase.config";
import { getUserByFirebaseID, updatePremiumUserStatus } from "@/apiHandler/userApiHandler";
import Swal from "sweetalert2";
// Google provider
const googleProvider = new GoogleAuthProvider();

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// AUTH PROVIDER

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);
  const [isLoading, setisLoading] = useState(true);

  const register = (email, password) => {
    setisLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).finally(() =>
      setisLoading(false)
    );
  };
  const updateUserProfile = (name, imgURL) => {
    setisLoading(true);
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: imgURL,
    }).finally(() => {
      setisLoading(false);
    });
  };

  const login = (email, password) => {
    setisLoading(true);
    return signInWithEmailAndPassword(auth, email, password).finally(() => {
      // console.log(user);
      return setisLoading(false);
    });
  };
  const logout = () => {
    setisLoading(true);
    return signOut(auth);
  };

  const signWithGoogle = () => {
    setisLoading(true);
    return signInWithPopup(auth, googleProvider).finally(() =>
      setisLoading(false)
    );
  };

  const resetPasswordEmail = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const addDbDataToUser = (dbuser) => {
    user.dbdata = dbuser;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setisLoading(true);
        const result = await getUserByFirebaseID(user.uid);
        if (!result.success) {
           Swal.fire({
             icon: "error",
             title: "geting error to fetch dbuser data",
             text: result.error,
           });
           setUser(user)
           setisLoading(false);
        }
        user.dbdata = result.data.data
        setUser(user);
        // console.log(user);
        setisLoading(false);
        // console.log(user);
      } else {
        setUser(null);
        setisLoading(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const checkPremiumExpiry = (userData) => {
    if (userData.premiumTaken && Date.now() > userData.premiumTaken) {
      userData.premiumStatus = false;
      userData.premiumTaken = null;
      localStorage.setItem("currentUser", JSON.stringify(userData));
    }
  };
  const updateUserPremium = (subscriptionPeriod) => {
    const now = Date.now();
    let expiryTime;

    switch (subscriptionPeriod) {
      case "1-minute":
        expiryTime = now + 1 * 60 * 1000; // 1 minute
        break;
      case "5-days":
        expiryTime = now + 5 * 24 * 60 * 60 * 1000; // 5 days
        break;
      case "10-days":
        expiryTime = now + 10 * 24 * 60 * 60 * 1000; // 10 days
        break;
      default:
        expiryTime = now + 1 * 60 * 1000; // Default 1 min
    }

    const updatedUser = {
      premiumStatus: true,
      premiumTaken: expiryTime,
    };
    const updateUserPremium = updatePremiumUserStatus(updatedUser, user.dbdata._id)
    if (updateUserPremium.success) {
      setUser((prevUser)=>({
        ...prevUser,
        dbdata : updateUserPremium.data
      }));
    } else {
      console.error("somethign error on updateing premium user")
    }
    // setUser(updatedUser);
    
  };

  // old methods --------->>>>>>>>>
  // useEffect(() => {
  //   // Simulate checking for existing session
  //   const savedUser = localStorage.getItem("currentUser");
  //   if (savedUser) {
  //     const parsedUser = JSON.parse(savedUser);
  //     // Check if premium subscription has expired
  //     checkPremiumExpiry(parsedUser);
  //     setUser(parsedUser);
  //   }
  //   setLoading(false);
  // }, []);

  // const login = async (email, password) => {
  //   // Simulate API call
  //   try {
  //     const response = await fetch("/users.json");
  //     const users = await response.json();
  //     console.log(users);

  //     const foundUser = users.find((u) => u.email === email);
  //     console.log(foundUser);
  //     if (foundUser) {
  //       checkPremiumExpiry(foundUser);
  //       // In a real app, you'd verify the password here
  //       setUser(foundUser);
  //       localStorage.setItem("currentUser", JSON.stringify(foundUser));
  //       return { success: true };
  //     } else {
  //       return { success: false, error: "Invalid credentials" };
  //     }
  //   } catch (error) {
  //     return { success: false, error: "Login failed" };
  //   }
  // };

  // const register = async (userData) => {
  //   // Simulate API call
  //   try {
  //     const newUser = {
  //       id: Date.now(),
  //       ...userData,
  //       role: "user",
  //       premiumStatus: false,
  //       joinDate: new Date().toISOString(),
  //       photo: "/placeholder.svg?height=100&width=100",
  //     };

  //     setUser(newUser);
  //     localStorage.setItem("currentUser", JSON.stringify(newUser));
  //     return { success: true };
  //   } catch (error) {
  //     return { success: false, error: "Registration failed" };
  //   }
  // };

  // const logout = () => {
  //   setUser(null);
  //   localStorage.removeItem("currentUser");
  // };

  // const updateProfile = (updatedData) => {
  //   const updatedUser = { ...user, ...updatedData };
  //   setUser(updatedUser);
  //   localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  // };
  // console.log(user);
  const value = {
    auth,
    isLoading,
    user,
    register,
    login,
    logout,
    signWithGoogle,
    updateUserProfile,
    resetPasswordEmail,
    addDbDataToUser,
    updateUserPremium,

    // user,
    // login,
    // register,
    // logout,
    // updateProfile,
    // loading,
    // isAuthenticated: !!user,
    // isAdmin: user?.role === "admin",
    // isPremium: user?.premiumStatus || false,
    // updateUserPremium,
    // checkPremiumExpiry,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
