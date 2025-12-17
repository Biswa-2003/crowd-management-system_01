'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, validated against API
        router.push('/dashboard');
    };

    return (
        <div className="h-screen w-full flex relative overflow-hidden">
            {/* Background Overlay Image */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80)',
                    filter: 'brightness(0.4)'
                }}
            />

            <div className="container mx-auto px-6 relative z-10 flex items-center justify-between w-full h-full">
                {/* Left Content */}
                <div className="flex-1 max-w-2xl text-white">
                    <h1 className="text-5xl font-bold leading-tight mb-4">
                        Welcome to the<br />
                        Crowd Management System
                    </h1>
                </div>

                {/* Right Content - Login Card */}
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
                        {/* Card Header */}
                        <div className="bg-[var(--primary)] p-6 flex flex-col items-center justify-center text-white">
                            <div className="flex items-center gap-2 mb-2">
                                {/* Logo Icon Placeholder */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                                </svg>
                                <span className="text-2xl font-bold tracking-tight">kloudspot</span>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-8">
                            <form onSubmit={handleLogin} className="flex flex-col gap-5">
                                <div>
                                    <label className="text-xs font-bold text-gray-700 mb-1 block">Log In *</label>
                                    <input
                                        type="text"
                                        defaultValue="Parking_solutions"
                                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[var(--primary)] transition-colors text-sm"
                                    />
                                </div>

                                <div className="relative">
                                    <label className="text-xs font-bold text-gray-700 mb-1 block">Password *</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            defaultValue="pass1234"
                                            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[var(--primary)] transition-colors text-sm"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[var(--primary)]"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-[var(--primary)] text-white py-3 rounded font-bold hover:bg-[var(--primary-hover)] transition-colors mt-2">
                                    Login
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
