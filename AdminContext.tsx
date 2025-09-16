import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface StoreSettings {
  storeName: string;
  discordLink: string;
  cashAppLink: string;
  paypalLink: string;
  adminEmail: string;
}

interface AdminContextType {
  isAdminAuthenticated: boolean;
  storeSettings: StoreSettings;
  login: (password: string) => boolean;
  logout: () => void;
  updateSettings: (settings: Partial<StoreSettings>) => void;
  changePassword: (newPassword: string) => void;
  sendVerificationCode: (email: string) => string;
  verifyCode: (code: string) => boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: "VARG Fibercraft 1000x | ASE | CA",
  discordLink: "https://discord.gg/your-server",
  cashAppLink: "https://cash.app/$YourTag",
  paypalLink: "https://paypal.me/YourPayPal",
  adminEmail: "admin@arkstore.com"
};

// Simple hash function for password storage
const hashPassword = (password: string): string => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
};

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [codeExpiry, setCodeExpiry] = useState<number>(0);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('arkstore_settings');
    if (savedSettings) {
      setStoreSettings(JSON.parse(savedSettings));
    }

    // Initialize default password if not set
    const hasPassword = localStorage.getItem('arkstore_password');
    if (!hasPassword) {
      localStorage.setItem('arkstore_password', hashPassword('admin123'));
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('arkstore_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  const login = (password: string): boolean => {
    const storedPasswordHash = localStorage.getItem('arkstore_password');
    const inputPasswordHash = hashPassword(password);
    
    if (storedPasswordHash === inputPasswordHash) {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminAuthenticated(false);
  };

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setStoreSettings(prev => ({ ...prev, ...newSettings }));
  };

  const changePassword = (newPassword: string) => {
    const hashedPassword = hashPassword(newPassword);
    localStorage.setItem('arkstore_password', hashedPassword);
  };

  const sendVerificationCode = (email: string): string => {
    // Generate 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setVerificationCode(code);
    setCodeExpiry(Date.now() + 5 * 60 * 1000); // 5 minutes expiry
    
    // Simulate email sending (in real app, this would call an API)
    console.log(`Verification code sent to ${email}: ${code}`);
    alert(`Simulated email sent! Your verification code is: ${code}`);
    
    return code;
  };

  const verifyCode = (code: string): boolean => {
    if (Date.now() > codeExpiry) {
      return false; // Code expired
    }
    
    if (code === verificationCode) {
      setVerificationCode('');
      setCodeExpiry(0);
      return true;
    }
    return false;
  };

  return (
    <AdminContext.Provider value={{
      isAdminAuthenticated,
      storeSettings,
      login,
      logout,
      updateSettings,
      changePassword,
      sendVerificationCode,
      verifyCode
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};