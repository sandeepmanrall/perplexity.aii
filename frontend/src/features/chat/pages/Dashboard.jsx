import React, { useState } from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';

const Dashboard = () => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true);

    // Naya state: Sidebar ke 'New' button ko MainContent se jodne ke liye
    const [resetTrigger, setResetTrigger] = useState(0);

    const handleNewChat = () => {
        setResetTrigger(prev => prev + 1);
        if (window.innerWidth < 768) {
            setIsMobileOpen(false); // Mobile me click karne par sidebar khud band ho jaye
        }
    };

    return (
        <div className={`flex h-screen font-sans overflow-hidden ${isDarkMode ? 'bg-[#121212] text-neutral-200' : 'bg-white text-neutral-800'}`}>

            <Sidebar
                isMobileOpen={isMobileOpen}
                setIsMobileOpen={setIsMobileOpen}
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
                onNewChat={handleNewChat} // 👈 Ye function Sidebar ko diya
            />

            <MainContent
                setIsMobileOpen={setIsMobileOpen}
                isDarkMode={isDarkMode}
                resetTrigger={resetTrigger} // 👈 Ye trigger MainContent ko diya
            />

        </div>
    );
};

export default Dashboard;