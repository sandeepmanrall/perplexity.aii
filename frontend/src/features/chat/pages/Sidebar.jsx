import React, { useState } from 'react';
import { PanelLeftClose, PanelRightClose, Plus, LogOut, Bell, ChevronDown, Trash2, Moon, Sun } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useSelector } from 'react-redux';
import { useChat } from '../hook/useChat';
import { useAuth } from '../../auth/hook/useAuth';

const Sidebar = ({ isMobileOpen, setIsMobileOpen, isDarkMode, setIsDarkMode, onNewChat }) => {

    const {handleOpenChat, handleDeleteChat} = useChat();
    const chats = useSelector(state => state.chat.chats);
    const currentChatId = useSelector(state => state.chat.currentChatId);
     const {handleLogout} = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSessionsOpen, setIsSessionsOpen] = useState(true);
    
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

    // Dummy sessions ab use nahi honge kyonki humne neeche asali 'chats' object use kar liya hai. 
    // Isko chahe toh delete kar dena.
    const dummySessions = [
        "hello", "bro dekh maine jaise ek loop likh", "bro dekh maine jaise ek loop likh", 
        "bro dekh maine jaise ek loop likh", "bro dekh maine jaise ek loop likh", 
        "bro dekh maine jaise ek loop likh",  "bro dekh maine jaise ek loop likh", 
        "bro ek concept clear kr jaise hun", "muje trading vn code chaiye", "ess paper ke sare sawalo ka jaw"
    ];

    const handleScroll = (e) => {
        if (e.target.scrollTop > 0) setIsScrolled(true);
        else setIsScrolled(false);
    };

    const PerplexityLogo = ({ className }) => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M5.73486 2L11.4299 7.24715V7.24595V2.01211H12.5385V7.27063L18.2591 2V7.98253H20.6078V16.6118H18.2663V21.9389L12.5385 16.9066V21.9967H11.4299V16.9896L5.74131 22V16.6118H3.39258V7.98253H5.73486V2ZM10.5942 9.0776H4.50118V15.5167H5.73992V13.4856L10.5942 9.0776ZM6.84986 13.9715V19.5565L11.4299 15.5225V9.81146L6.84986 13.9715ZM12.5704 15.4691L17.1577 19.4994V16.6118H17.1518V13.9663L12.5704 9.80608V15.4691ZM18.2663 15.5167H19.4992V9.0776H13.4516L18.2663 13.4399V15.5167ZM17.1505 7.98253V4.51888L13.3911 7.98253H17.1505ZM10.6028 7.98253L6.84346 4.51888V7.98253H10.6028Z" />
        </svg>
    );

    return (
        <>
            {isMobileOpen && (
                <div className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity" onClick={() => setIsMobileOpen(false)} />
            )}

            <div className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out border-r
                ${isDarkMode ? 'bg-[#191a1a] border-neutral-800 text-neutral-400' : 'bg-neutral-50 border-neutral-200 text-neutral-600'}
                w-[75vw] max-w-[320px] ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0 md:static md:h-screen
                ${isCollapsed ? 'md:w-[80px]' : 'md:w-[280px]'} 
            `}>
                <div className={`flex flex-col gap-1 px-3 pt-4 pb-2 z-10 shrink-0 transition-all duration-200 
                    ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'} 
                    ${isScrolled ? (isDarkMode ? 'border-b border-neutral-700' : 'border-b border-neutral-300') : 'border-b border-transparent'}`}>

                    <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                        {isCollapsed ? (
                            <div className={`p-2 rounded-md cursor-pointer transition-colors duration-200 group/topbtn relative flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`} onClick={() => setIsCollapsed(false)}>
                                <PerplexityLogo className={`w-6 h-6 absolute transition-opacity duration-200 group-hover/topbtn:opacity-0 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
                                <PanelRightClose size={24} className={`opacity-0 transition-opacity duration-200 group-hover/topbtn:opacity-100 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
                            </div>
                        ) : (
                            <>
                                <div className={`p-2 rounded-md cursor-pointer transition-colors duration-200 ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
                                    <PerplexityLogo className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
                                </div>
                                <button onClick={() => setIsCollapsed(true)} className={`p-2 rounded-md cursor-pointer transition-colors duration-200 md:block hidden ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}><PanelLeftClose size={20} /></button>
                                <button onClick={() => setIsMobileOpen(false)} className={`p-2 rounded-md cursor-pointer transition-colors duration-200 md:hidden block ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}><PanelLeftClose size={20} /></button>
                            </>
                        )}
                    </div>

                    <div onClick={onNewChat} className={`flex items-center gap-3 px-2 py-2 mt-1 w-full rounded-md cursor-pointer transition-colors duration-200 group ${isCollapsed ? 'justify-center' : ''} ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
                        <div className={`flex items-center justify-center p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-[#2e2e2e] group-hover:bg-[#3e3e3e]' : 'bg-neutral-200 group-hover:bg-neutral-300'}`}>
                            <Plus size={17} className={isDarkMode ? 'text-white' : 'text-neutral-900'} />
                        </div>
                        {!isCollapsed && <span className={`font-medium text-[15px] ${isDarkMode ? 'text-white' : 'text-neutral-900'}`}>New</span>}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 pt-3 pb-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-neutral-600 [&::-webkit-scrollbar-thumb]:rounded-full" onScroll={handleScroll}>
                    {!isCollapsed && (
                        <div className="flex flex-col">
                            <div onClick={() => setIsSessionsOpen(!isSessionsOpen)} className={`flex items-center justify-between px-2 py-2.5 mb-1 cursor-pointer rounded-md transition-colors group ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
                                <span className="text-[14px] font-semibold text-neutral-400 group-hover:text-neutral-300">Sessions</span>
                                <ChevronDown size={17} className={`text-neutral-400 transition-transform duration-300 ${isSessionsOpen ? '' : '-rotate-90'}`} />
                            </div>
                            <div className={`flex flex-col transition-all duration-300 overflow-hidden ${isSessionsOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                {/* 
                                    1. Yahan maine dummySessions map ko hata kar Object.values(chats).map kar diya hai.
                                    2. Redux ke 'chats' object se hum actual data fetch kar rahe hain. 
                                */}
                                {Object.values(chats).map((chat,index) => (
                                    <div 
                                        key={index} 
                                        // Yahan onClick par 'handleOpenChat' call kar rahe hain aur usme uss chat ki ID paas kar rahe hain
                                        onClick={() => handleOpenChat(chat.id,chats)}
                                        className={`group flex items-center justify-between px-2 py-3 text-[14px] rounded-md cursor-pointer transition-colors ${isDarkMode ? 'text-neutral-300 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}
                                    >
                                        {/* Yahan 'session' text ki jagah 'chat.title' show karwa rahe hain */}
                                        {/* <span className="truncate pr-3">{chat.title}</span> */}
                                        <div className="truncate pr-3 flex-1 overflow-hidden whitespace-nowrap">
                                      <ReactMarkdown
                                             components={{
                                                // Markdown by default <p> tag banata hai, usko <span> banayenge taaki ek line me text fit rahe aur truncate kaam kare
                                          p: ({ children }) => <span>{children}</span>}}   >
                                          {chat.title}
                                           </ReactMarkdown>
                                       </div>
                                     <div   onClick={() => handleDeleteChat(chat.id)}>
                                           <Trash2 
                                      
                                        size={15} className="text-neutral-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                     </div>
                                    </div>
                                ))}
                            </div> 
                        </div>
                    )}
                </div>

                <div className={`mt-auto pb-4 pt-3 px-3 z-10 shrink-0 ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'}`}>
                    <div className="relative w-full">
                        
                        {isProfileMenuOpen && !isCollapsed && (
                            <div className={`absolute bottom-full left-0 w-full z-50 ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'}`}>
                                <div className={`flex flex-col border-t ${isDarkMode ? 'border-neutral-800' : 'border-neutral-300'}`}>
                                    
                                    <div 
                                        onClick={() => {
                                            setIsDarkMode(!isDarkMode);
                                            setIsProfileMenuOpen(false);
                                        }} 
                                        className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-200 text-neutral-700'}`}
                                    >
                                        {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
                                        <span className="text-[13px] font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                                    </div>
                                    
                                    <div className={`h-[1px] w-full ${isDarkMode ? 'bg-neutral-800' : 'bg-neutral-300'}`}></div>
                                    
                                    <div
                                    onClick={() => {
                                         handleLogout();
                                         setIsProfileMenuOpen(false);

                                    }}
                                    className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors text-red-500 ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-red-50'}`}>

                                        <LogOut size={15} />
                                        <span className="text-[13px] font-medium">Log out</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div 
                            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                            className={`flex items-center px-2 py-2.5 cursor-pointer transition-colors ${
                                isProfileMenuOpen 
                                    ? (isDarkMode ? 'bg-[#191a1a] border-t border-neutral-800' : 'bg-neutral-50 border-t border-neutral-300') 
                                    : (isDarkMode ? 'border-t border-transparent hover:bg-[#2e2e2e]' : 'border-t border-transparent hover:bg-neutral-200')
                            } ${isCollapsed ? 'justify-center px-0' : 'justify-between'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-[34px] h-[34px] bg-neutral-700 overflow-hidden shrink-0">
                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=sandeep" alt="Profile" className="w-full h-full object-cover" />
                                </div>
                                {!isCollapsed && <span className={`text-[14px] font-medium ${isDarkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>sandeep manral</span>}
                            </div>
                            {!isCollapsed && <ChevronDown size={17} className={`${isDarkMode ? 'text-neutral-500' : 'text-neutral-400'} transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;





// import React, { useState } from 'react';
// import { PanelLeftClose, PanelRightClose, Plus, LogOut, Bell, ChevronDown, Trash2, Moon, Sun } from 'lucide-react';
// import {chats} from "../state/chat.slice"
// import { useSelector } from 'react-redux';
// import { useChat } from '../hook/useChat';
// const Sidebar = ({ isMobileOpen, setIsMobileOpen, isDarkMode, setIsDarkMode, onNewChat }) => {

//     const {handleOpenChat} = useChat();
//     const chats = useSelector(state => state.chat.chats);

    
//     const [isCollapsed, setIsCollapsed] = useState(false);
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [isSessionsOpen, setIsSessionsOpen] = useState(false);
    
//     const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

//     const dummySessions = [
//         "hello", "bro dekh maine jaise ek loop likh", "bro dekh maine jaise ek loop likh", 
//         "bro dekh maine jaise ek loop likh", "bro dekh maine jaise ek loop likh", 
//         "bro dekh maine jaise ek loop likh",  "bro dekh maine jaise ek loop likh", 
//         "bro ek concept clear kr jaise hun", "muje trading vn code chaiye", "ess paper ke sare sawalo ka jaw"
//     ];

//     const handleScroll = (e) => {
//         if (e.target.scrollTop > 0) setIsScrolled(true);
//         else setIsScrolled(false);
//     };

//     const PerplexityLogo = ({ className }) => (
//         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
//             <path d="M5.73486 2L11.4299 7.24715V7.24595V2.01211H12.5385V7.27063L18.2591 2V7.98253H20.6078V16.6118H18.2663V21.9389L12.5385 16.9066V21.9967H11.4299V16.9896L5.74131 22V16.6118H3.39258V7.98253H5.73486V2ZM10.5942 9.0776H4.50118V15.5167H5.73992V13.4856L10.5942 9.0776ZM6.84986 13.9715V19.5565L11.4299 15.5225V9.81146L6.84986 13.9715ZM12.5704 15.4691L17.1577 19.4994V16.6118H17.1518V13.9663L12.5704 9.80608V15.4691ZM18.2663 15.5167H19.4992V9.0776H13.4516L18.2663 13.4399V15.5167ZM17.1505 7.98253V4.51888L13.3911 7.98253H17.1505ZM10.6028 7.98253L6.84346 4.51888V7.98253H10.6028Z" />
//         </svg>
//     );

//     return (
//         <>
//             {isMobileOpen && (
//                 <div className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity" onClick={() => setIsMobileOpen(false)} />
//             )}

//             <div className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out border-r
//                 ${isDarkMode ? 'bg-[#191a1a] border-neutral-800 text-neutral-400' : 'bg-neutral-50 border-neutral-200 text-neutral-600'}
//                 w-[75vw] max-w-[320px] ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
//                 md:translate-x-0 md:static md:h-screen
//                 ${isCollapsed ? 'md:w-[80px]' : 'md:w-[280px]'} 
//             `}>
//                 <div className={`flex flex-col gap-1 px-3 pt-4 pb-2 z-10 shrink-0 transition-all duration-200 
//                     ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'} 
//                     ${isScrolled ? (isDarkMode ? 'border-b border-neutral-700' : 'border-b border-neutral-300') : 'border-b border-transparent'}`}>

//                     <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
//                         {isCollapsed ? (
//                             <div className={`p-2 rounded-md cursor-pointer transition-colors duration-200 group/topbtn relative flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`} onClick={() => setIsCollapsed(false)}>
//                                 <PerplexityLogo className={`w-6 h-6 absolute transition-opacity duration-200 group-hover/topbtn:opacity-0 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
//                                 <PanelRightClose size={24} className={`opacity-0 transition-opacity duration-200 group-hover/topbtn:opacity-100 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
//                             </div>
//                         ) : (
//                             <>
//                                 <div className={`p-2 rounded-md cursor-pointer transition-colors duration-200 ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
//                                     <PerplexityLogo className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-neutral-900'}`} />
//                                 </div>
//                                 <button onClick={() => setIsCollapsed(true)} className={`p-2 rounded-md cursor-pointer transition-colors duration-200 md:block hidden ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}><PanelLeftClose size={20} /></button>
//                                 <button onClick={() => setIsMobileOpen(false)} className={`p-2 rounded-md cursor-pointer transition-colors duration-200 md:hidden block ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}><PanelLeftClose size={20} /></button>
//                             </>
//                         )}
//                     </div>

//                     <div onClick={onNewChat} className={`flex items-center gap-3 px-2 py-2 mt-1 w-full rounded-md cursor-pointer transition-colors duration-200 group ${isCollapsed ? 'justify-center' : ''} ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
//                         <div className={`flex items-center justify-center p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-[#2e2e2e] group-hover:bg-[#3e3e3e]' : 'bg-neutral-200 group-hover:bg-neutral-300'}`}>
//                             <Plus size={17} className={isDarkMode ? 'text-white' : 'text-neutral-900'} />
//                         </div>
//                         {!isCollapsed && <span className={`font-medium text-[15px] ${isDarkMode ? 'text-white' : 'text-neutral-900'}`}>New</span>}
//                     </div>
//                 </div>

//                 <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 pt-3 pb-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-neutral-600 [&::-webkit-scrollbar-thumb]:rounded-full" onScroll={handleScroll}>
//                     {!isCollapsed && (
//                         <div className="flex flex-col">
//                             <div onClick={() => setIsSessionsOpen(!isSessionsOpen)} className={`flex items-center justify-between px-2 py-2.5 mb-1 cursor-pointer rounded-md transition-colors group ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-neutral-200'}`}>
//                                 <span className="text-[14px] font-semibold text-neutral-400 group-hover:text-neutral-300">Sessions</span>
//                                 <ChevronDown size={17} className={`text-neutral-400 transition-transform duration-300 ${isSessionsOpen ? '' : '-rotate-90'}`} />
//                             </div>
//                             <div className={`flex flex-col transition-all duration-300 overflow-hidden ${isSessionsOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
//                                 {dummySessions.map((session, index) => (
//                                     <div key={index} className={`group flex items-center justify-between px-2 py-3 text-[14px] rounded-md cursor-pointer transition-colors ${isDarkMode ? 'text-neutral-300 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}>
//                                         <span className="truncate pr-3">{session}</span>
//                                         <Trash2 size={15} className="text-neutral-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
//                                     </div>
//                                 ))}
//                             </div> 
//                         </div>
//                     )}
//                 </div>

//                 <div className={`mt-auto pb-4 pt-3 px-3 z-10 shrink-0 ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'}`}>
//                     <div className="relative w-full">
                        
//                         {isProfileMenuOpen && !isCollapsed && (
//                             <div className={`absolute bottom-full left-0 w-full z-50 ${isDarkMode ? 'bg-[#191a1a]' : 'bg-neutral-50'}`}>
//                                 <div className={`flex flex-col border-t ${isDarkMode ? 'border-neutral-800' : 'border-neutral-300'}`}>
                                    
//                                     <div 
//                                         onClick={() => {
//                                             setIsDarkMode(!isDarkMode);
//                                             setIsProfileMenuOpen(false);
//                                         }} 
//                                         className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-200 text-neutral-700'}`}
//                                     >
//                                         {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
//                                         <span className="text-[13px] font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
//                                     </div>
                                    
//                                     <div className={`h-[1px] w-full ${isDarkMode ? 'bg-neutral-800' : 'bg-neutral-300'}`}></div>
                                    
//                                     <div className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors text-red-500 ${isDarkMode ? 'hover:bg-[#2e2e2e]' : 'hover:bg-red-50'}`}>
//                                         <LogOut size={15} />
//                                         <span className="text-[13px] font-medium">Log out</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}

//                         <div 
//                             onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
//                             className={`flex items-center px-2 py-2.5 cursor-pointer transition-colors ${
//                                 isProfileMenuOpen 
//                                     ? (isDarkMode ? 'bg-[#191a1a] border-t border-neutral-800' : 'bg-neutral-50 border-t border-neutral-300') 
//                                     : (isDarkMode ? 'border-t border-transparent hover:bg-[#2e2e2e]' : 'border-t border-transparent hover:bg-neutral-200')
//                             } ${isCollapsed ? 'justify-center px-0' : 'justify-between'}`}
//                         >
//                             <div className="flex items-center gap-3">
//                                 <div className="w-[34px] h-[34px] bg-neutral-700 overflow-hidden shrink-0">
//                                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=sandeep" alt="Profile" className="w-full h-full object-cover" />
//                                 </div>
//                                 {!isCollapsed && <span className={`text-[14px] font-medium ${isDarkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>sandeep manral</span>}
//                             </div>
//                             {!isCollapsed && <ChevronDown size={17} className={`${isDarkMode ? 'text-neutral-500' : 'text-neutral-400'} transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Sidebar;