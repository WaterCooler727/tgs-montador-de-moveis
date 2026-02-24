import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface AuthContextType {
  user: { email: string } | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Credenciais de admin
const ADMIN_EMAIL = 'admin@tgs.com';
const ADMIN_PASSWORD = 'tgs2024';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se já está logado
    const savedAuth = localStorage.getItem('tgs_admin_auth');
    if (savedAuth === 'true') {
      setUser({ email: ADMIN_EMAIL });
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    // Validar inputs
    if (!email || !password) {
      return { error: new Error('Email e senha são obrigatórios') };
    }

    // Verificar credenciais
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem('tgs_admin_auth', 'true');
      setUser({ email: ADMIN_EMAIL });
      return { error: null };
    }

    return { error: new Error('Email ou senha incorretos') };
  };

  const signOut = async () => {
    localStorage.removeItem('tgs_admin_auth');
    setUser(null);
  };

  const value = {
    user,
    loading,
    signIn,
    signOut,
    isAdmin: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
