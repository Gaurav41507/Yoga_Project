import { useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

/**
 * Auto logout hook - logs out user after 1 hour of inactivity
 * Tracks user activity (mouse, keyboard, touch events)
 * @param {number} timeout - Timeout in milliseconds (default: 1 hour)
 */
export const useAutoLogout = (timeout = 60 * 60 * 1000) => {
    const navigate = useNavigate();
    const timeoutRef = useRef(null);
    const warningTimeoutRef = useRef(null);

    const logout = useCallback(() => {
        // Clear tokens
        localStorage.removeItem('Admintoken');
        localStorage.removeItem('AdminRefreshToken');

        // Show logout message
        toast.error('Session expired due to inactivity. Please login again.');

        // Redirect to login
        navigate('/login', { replace: true });
    }, [navigate]);

    const showWarning = useCallback(() => {
        toast('Your session will expire in 5 minutes due to inactivity.', {
            icon: '⚠️',
            duration: 5000,
        });
    }, []);

    const resetTimer = useCallback(() => {
        // Clear existing timers
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        if (warningTimeoutRef.current) {
            clearTimeout(warningTimeoutRef.current);
        }

        // Set warning timer (5 minutes before logout)
        warningTimeoutRef.current = setTimeout(() => {
            showWarning();
        }, timeout - 5 * 60 * 1000);

        // Set logout timer
        timeoutRef.current = setTimeout(() => {
            logout();
        }, timeout);
    }, [timeout, logout, showWarning]);

    useEffect(() => {
        // Events to track user activity
        const events = [
            'mousedown',
            'mousemove',
            'keypress',
            'scroll',
            'touchstart',
            'click',
        ];

        // Reset timer on any activity
        const handleActivity = () => {
            resetTimer();
        };

        // Add event listeners
        events.forEach((event) => {
            document.addEventListener(event, handleActivity);
        });

        // Initialize timer
        resetTimer();

        // Cleanup
        return () => {
            events.forEach((event) => {
                document.removeEventListener(event, handleActivity);
            });
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            if (warningTimeoutRef.current) {
                clearTimeout(warningTimeoutRef.current);
            }
        };
    }, [resetTimer]);

    return { logout };
};
