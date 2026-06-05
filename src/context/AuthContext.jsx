import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const savedProfile = JSON.parse(localStorage.getItem("nexoraProfile")) || {};

        setUser({
          uid: currentUser.uid,
          name: currentUser.displayName || savedProfile.name || "Student",
          email: currentUser.email,
          verified: currentUser.emailVerified,
          college: savedProfile.college || "",
          degree: savedProfile.degree || "",
          goal: savedProfile.goal || "",
        });
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return unsub;
  }, []);

  const register = async (form) => {
    const result = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    await sendEmailVerification(result.user);

    localStorage.setItem(
      "nexoraProfile",
      JSON.stringify({
        name: form.name,
        college: form.college,
        degree: form.degree,
        goal: form.goal,
      })
    );

    return result.user;
  };

  const login = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password);

    if (!result.user.emailVerified) {
      throw new Error("Please verify your email before logging in.");
    }

    return result.user;
  };

  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    return await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateUser = (updatedUser) => {
    localStorage.setItem(
      "nexoraProfile",
      JSON.stringify({
        name: updatedUser.name,
        college: updatedUser.college,
        degree: updatedUser.degree,
        goal: updatedUser.goal,
      })
    );

    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, googleLogin, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);