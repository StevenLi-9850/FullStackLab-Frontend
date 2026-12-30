import { createContext, useContext } from 'react';

export const UserInfoContext = createContext(null);

export function useUserInfo() {
    const ctx = useContext(UserInfoContext);
    if (!ctx) {
        throw new Error("useUserInfo must be used inside <UserInfoProvider>");
    }
    return ctx;
}