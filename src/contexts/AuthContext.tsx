// Authentication Context using AWS Cognito
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Amplify } from 'aws-amplify';
import {
  signIn,
  signUp,
  signOut,
  confirmSignUp,
  getCurrentUser,
  fetchAuthSession,
  type SignInOutput,
  type SignUpOutput,
} from 'aws-amplify/auth';

// Configure Amplify
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_AWS_USER_POOL_ID || '',
      userPoolClientId: import.meta.env.VITE_AWS_USER_POOL_WEB_CLIENT_ID || '',
      loginWith: {
        email: true,
      },
      signUpVerificationMethod: 'code',
      userAttributes: {
        email: {
          required: true,
        },
        name: {
          required: true,
        },
        phone_number: {
          required: false,
        },
      },
    },
  },
});

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInUser: (email: string, password: string) => Promise<SignInOutput>;
  signUpUser: (email: string, password: string, name: string, phone?: string) => Promise<SignUpOutput>;
  confirmSignUpUser: (email: string, code: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const cognitoUser = await getCurrentUser();
      const session = await fetchAuthSession();
      const attributes = session.tokens?.idToken?.payload;

      if (cognitoUser && attributes) {
        setUser({
          id: cognitoUser.userId,
          email: attributes.email as string,
          name: attributes.name as string,
          phone: attributes.phone_number as string | undefined,
        });
      }
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function signInUser(email: string, password: string) {
    const result = await signIn({ username: email, password });
    await checkUser();
    return result;
  }

  async function signUpUser(email: string, password: string, name: string, phone?: string) {
    const userAttributes: Record<string, string> = {
      email,
      name,
    };

    if (phone) {
      userAttributes.phone_number = phone;
    }

    const result = await signUp({
      username: email,
      password,
      options: {
        userAttributes,
      },
    });

    return result;
  }

  async function confirmSignUpUser(email: string, code: string) {
    await confirmSignUp({ username: email, confirmationCode: code });
  }

  async function signOutUser() {
    await signOut();
    setUser(null);
  }

  async function refreshUser() {
    await checkUser();
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInUser,
        signUpUser,
        confirmSignUpUser,
        signOutUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
