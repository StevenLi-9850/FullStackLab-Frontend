import { useEffect, useMemo, useState } from 'react';
import { UserInfoContext } from './useUserInfo';


const STORAGE_KEY = 'userInfo';

const DEFAULT_LOCATION = {
    city: "Houston",
    state: "TX",
    country: "US",
    timeZone: "America/Chicago",
};

function loadSaved() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch {
        return {};
    }
}

export function UserInfoProvider({children}) {
    const [saved] = useState(loadSaved);

    const [userName, setUserName] = useState(saved.userName || "Guest");
    const [email, setEmail] = useState(saved.email || "");
    const [hasAccount, setHasAccount] = useState(saved.hasAccount || false);
    const [location, setLocation] = useState({...DEFAULT_LOCATION, ...saved.location});

    
    useEffect(() => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({userName, email, hasAccount, location})
            );
        } catch {
            // ignore storage errors
        }
    }, [userName, email, hasAccount, location]);

    const value = useMemo(
        () => ({
            userName,
            setUserName,
            email,
            setEmail,
            hasAccount,
            setHasAccount,
            ...location,
            setLocation: (next) => setLocation((prev) => ({...prev, ...next})),
            // Back to Guest + Houston defaults (used by Sign Out)
            resetUserInfo: () => {
                setUserName("Guest");
                setEmail("");
                setHasAccount(false);
                setLocation(DEFAULT_LOCATION);
            },
        }), [userName, email, hasAccount, location]
    );

    return <UserInfoContext.Provider value={value}> {children} </UserInfoContext.Provider>

};

