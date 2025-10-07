// src/pages/ForgotPasswordPage.jsx

import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/auth/forgot-password', { email });
            toast.success('Password reset link sent to your email!');
            setSubmitted(true);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send reset link.');
        }
    };
    
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold">Forgot Password</h2>
                {submitted ? (
                    <p className="text-gray-600">If an account with that email exists, a reset link has been sent. Please check your inbox.</p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <p className="text-sm text-gray-500">Enter your email address and we'll send you a link to reset your password.</p>
                        <div>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your-email@example.com" required className="w-full px-3 py-2 mt-1 border rounded-md text-center"/>
                        </div>
                        <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Send Reset Link</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordPage;