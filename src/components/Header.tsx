'use client';

import { Bell, Menu, ChevronDown, MapPin, Calendar } from 'lucide-react';

export default function Header({ title }: { title: string }) {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-20">
            {/* Left Section: Branding & Navigation */}
            <div className="flex items-center gap-4">
                <button className="text-gray-500 hover:text-gray-700">
                    <Menu size={24} />
                </button>

                <div className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--primary)]">
                        <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                    </svg>
                    <span className="font-bold text-lg tracking-tight text-gray-800">kloudspot</span>
                </div>

                <div className="h-6 w-px bg-gray-300 mx-2"></div>

                <span className="font-medium text-gray-600">Crowd Solutions</span>

                <div className="h-6 w-px bg-gray-300 mx-2"></div>

                <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <MapPin size={18} className="text-gray-500" />
                    <span className="font-medium text-gray-800">Avenue Mall</span>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>

            {/* Right Section: Widgets & Profile */}
            <div className="flex items-center gap-6">

                {/* Language Selector */}
                <div className="flex items-center gap-1 cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold">En</div>
                    <span className="text-gray-400 text-xs">ع</span>
                </div>

                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-[var(--primary)] transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                {/* User Profile */}
                <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-gray-100 shadow-sm cursor-pointer"
                />

            </div>
        </header>
    )
}

export function PageHeader({ title }: { title: string }) {
    // This component is for the sub-header below the main nav, if needed.
    // Based on screenshot, "Overview" and "Date" are in the content area.
    const today = "Today"; // Placeholder logic for now

    return (
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <div className="bg-white border border-gray-200 rounded px-4 py-2 flex items-center gap-3 shadow-sm">
                <Calendar size={18} className="text-gray-500" />
                <span className="font-medium text-gray-700">Today</span>
            </div>
        </div>
    );
}
