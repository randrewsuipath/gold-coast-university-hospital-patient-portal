import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
interface AuthContextType {
  isAuthenticated: boolean;
  phoneNumber: string | null;
  patientId: string | null;
  login: (phone: string, code: string) => Promise<boolean>;
  logout: () => void;
  sendCode: (phone: string) => Promise<boolean>;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [patientId, setPatientId] = useState<string | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const stored = localStorage.getItem('gcuh_auth');
    if (stored) {
      try {
        const auth = JSON.parse(stored);
        setIsAuthenticated(true);
        setPhoneNumber(auth.phoneNumber);
        setPatientId(auth.patientId);
      } catch (err) {
        console.error('Failed to parse stored auth:', err);
        localStorage.removeItem('gcuh_auth');
      }
    }
  }, []);
  const sendCode = useCallback(async (phone: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log(`SMS code sent to ${phone}: 123456`);
    return true;
  }, []);
  const login = useCallback(async (phone: string, code: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    if (code === '123456') {
      const auth = {
        phoneNumber: phone,
        patientId: 'PT' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        timestamp: Date.now()
      };
      localStorage.setItem('gcuh_auth', JSON.stringify(auth));
      setIsAuthenticated(true);
      setPhoneNumber(phone);
      setPatientId(auth.patientId);
      return true;
    }
    return false;
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem('gcuh_auth');
    setIsAuthenticated(false);
    setPhoneNumber(null);
    setPatientId(null);
    navigate('/login');
  }, [navigate]);
  return (
    <AuthContext.Provider value={{ isAuthenticated, phoneNumber, patientId, login, logout, sendCode }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuthContext(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
}