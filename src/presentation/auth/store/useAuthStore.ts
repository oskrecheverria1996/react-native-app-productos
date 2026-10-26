import { authCheckStatus, authLogin, authRegister } from "@/core/auth/actions/auth-actions";
import { User } from "@/core/auth/interface/user";
import { create } from 'zustand';
import { SecureStorageAdapter } from "../../../../helpers/adapters/secure-storage.adapter";

export type AuthStatus = 'authenticated' | 'unathenticated' | 'checking';

export interface AuthState {
  // Properties
  status: AuthStatus;
  token?: string;
  user?: User;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  checkStatus: () => Promise<void>;
  logout: () => Promise<void>;
  changeStatus: (token?: string, user?: User) => Promise<boolean>;
  register: (fullName: string, email: string, password: string) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: 'checking',
  token: undefined,
  user: undefined,
  
  changeStatus: async(token?: string, user?: User) => {

    if (!token || !user) {
      set({ status: 'unathenticated', token: undefined, user: undefined });
      // llamar logout
      // get().logout()
      await SecureStorageAdapter.deleteItem('token');
      return false;
    }
    
    set({
      status: 'authenticated',
      token: token,
      user: user
    });

    // guardar el token en el secure storage
    await SecureStorageAdapter.setItem('token', token);

    return true;
  },

  login: async(email: string, password: string) => {

    const resp = await authLogin(email, password);

    return get().changeStatus(resp?.token, resp?.user);

  },

  checkStatus: async() => {

    const resp = await authCheckStatus();

    get().changeStatus(resp?.token, resp?.user);
  },

  logout: async() => {
    // clear token del secure storage
    await SecureStorageAdapter.deleteItem('token');

    set({ status: 'unathenticated', token: undefined, user: undefined });
  },

  register: async(fullName, email, password) => {
    const resp = await authRegister(fullName, email, password);

    return get().changeStatus(resp?.token, resp?.user);
  },
}))