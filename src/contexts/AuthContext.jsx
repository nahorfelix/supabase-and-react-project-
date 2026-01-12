import { createContext, useState, useEffect, useContext } from "react";
import { supabase } from "../supabaseClient";

const AuthContext = createContext()

// export interface User { id: string; name: string; email: string; role: UserRole; avatar?: string; }

export const AuthContextProvider = ({ children }) => {
    const [session, setSession] = useState(undefined);
    const [userId, setUserId] = useState(undefined);
    const [userEmail, setUserEmail] = useState(undefined);
    const [userRole, setUserRole] = useState(undefined);
    const [userAvatar, setUserAvatar] = useState(undefined);
    const [userFullName, setUserFullName] = useState(undefined);


    //Sign Up 
    const signUpNewUser = async (email, password, name, role) => {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    'full_name': name,
                    'role': role
                }
            }
        })
        if (error) {
            console.error(`There was a problem signign up. ${error}`)
            return { success: false, error }
        }
        return { success: true, data }
    }

    // Sign in
    const signInUser = async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            })
            if (error) {
                console.error(`Sign in error occured: ${error}`)
                return { success: false, error: error.message }
            }
            console.log('Signed in successfully:', JSON.stringify(data.user, null, 2));
            return { success: true, data }
        } catch (error) {
            console.error(`An error occured: ${error}`)
        }
    }

    useEffect(() => {
        /*
        supabase.auth.getSession().then(({data: {session}}) => {
            setSession(session);
        })
        supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        })
        */

        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            if (session?.user) {
                // Restore user data from session
                setUserId(session.user.id);
                setUserEmail(session.user.email);
                setUserFullName(session.user.user_metadata?.full_name || '');
                setUserRole(session.user.user_metadata?.role || 'talentServices');
                setUserAvatar(session.user.user_metadata?.avatar || '');
            }
        })

        // Subscribe to auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session?.user) {
                // Update user data when session changes
                setUserId(session.user.id);
                setUserEmail(session.user.email);
                setUserFullName(session.user.user_metadata?.full_name || '');
                setUserRole(session.user.user_metadata?.role || 'talentServices');
                setUserAvatar(session.user.user_metadata?.avatar || '');
            } else {
                // Clear user data on logout
                setUserId(undefined);
                setUserEmail(undefined);
                setUserFullName(undefined);
                setUserRole(undefined);
                setUserAvatar(undefined);
            }
        })

        // Cleanup subscription on unmount
        return () => {
            subscription.unsubscribe();
        }

    }, [])

    //Sign out
    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error(`There was an error signing out: ${error}`)
        }
    }

    return (
        <AuthContext.Provider value={{ session, setSession, signUpNewUser, signInUser, signOut, userId, setUserId, userEmail, setUserEmail, userRole, setUserRole, userAvatar, setUserAvatar, userFullName, setUserFullName }}>
            {children}
        </AuthContext.Provider>
    )
}

export const UserAuth = () => {
    return useContext(AuthContext);
}
