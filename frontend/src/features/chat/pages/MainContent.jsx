

import React, { useState, useRef, useEffect } from 'react';
import { Menu, Plus, ChevronDown, ArrowRight, ArrowUp, Copy, Share, ThumbsUp, ThumbsDown, MoreHorizontal, ArrowLeft, X } from 'lucide-react';
import { useChat } from '../hook/useChat';
import { setCurrentChatId } from '../state/chat.slice'; // Redux action import kiya hai
// Redux se useDispatch bhi import kiya hai taaki currentChatId ko null set kar sakein
import { useSelector, useDispatch } from 'react-redux';
// Markdown render karne ke liye imports
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
const MainContent = ({ setIsMobileOpen, isDarkMode, resetTrigger }) => {

    const chat = useChat();
    const dispatch = useDispatch(); // Dispatch initialize kiya

    // Redux store se currentChatId aur chats dono nikal rahe hain
    const currentChatId = useSelector(state => state.chat.currentChatId); 
    const chats = useSelector(state => state.chat.chats); // <--- Yeh add kiya taaki messages map kar sakein
    
  
    
    useEffect(() => { 
        chat.handleGetChats();
    }, []);

    const [isModelOpen, setIsModelOpen] = useState(false);
    const [selectedModel, setSelectedModel] = useState('Model');

    const [inputValue, setInputValue] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [selectedImages, setSelectedImages] = useState([]);

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isMobileTyping, setIsMobileTyping] = useState(false);

    const dummyModels = ['Default Model', 'Advanced Model'];
    const dropdownRef = useRef(null);
    const fileInputRef = useRef(null);
    const textareaRef = useRef(null);

    useEffect(() => {
        if (resetTrigger > 0) {
            handleResetNew();
        }
    }, [resetTrigger]);

    // Ek naya effect lagaya hai: Agar currentChatId change hota hai (jaise history se purani chat select ki), toh isSubmitted true ho jaye
    useEffect(() => {
        if (currentChatId) {
            setIsSubmitted(true);
        }
    }, [currentChatId]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsModelOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
 
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
        }
    }, [inputValue]);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => URL.createObjectURL(file));
        setSelectedImages(prev => [...prev, ...newImages]);
    };

    const removeImage = (indexToRemove) => {
        setSelectedImages(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    // =========================================================
    // YAHAN TERI REQUEST KE HISAB SE CHANGES KIYE HAIN BRO
    // =========================================================
    const handleSubmit = async () => {
        const textToSend = inputValue.trim();
        
        if (textToSend || selectedImages.length > 0) {
            setSubmittedQuery(textToSend || 'Attached an image');
            
            // Input field clear karo aur UI state update karo
            setInputValue('');
            setSelectedImages([]);
            setIsSubmitted(true);
            setIsMobileTyping(false);
            setIsModelOpen(false);

            // TERA handleSendMessage YAHAN CALL HO RAHA HAI
            try {
                await chat.handleSendMessage({
                    message: textToSend || 'Attached an image', 
                    chatId: currentChatId // Nayi chat hogi toh null jayega, purani hogi toh ID jayegi
                });
            } catch (error) {
                console.error("Message send karte time error:", error);
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    // Naya chat start karne par sab kuch clear karke default state (shuruwat) par lane ke liye
    const handleResetNew = () => {
        setIsSubmitted(false);
        setIsMobileTyping(false);
        setInputValue('');
        setSubmittedQuery('');
        setSelectedImages([]);
        
        // YAHAN LOGIC ADD KIYA HAI: New chat click hone par currentChatId ko null set kar do.
        // NOTE: 'chat/setCurrentChatId' ko apne actual Redux action type ya action creator se replace kar lena.
        dispatch(setCurrentChatId(null));
    };

    const renderInputBox = (isBottomMode, onFocus) => (
        <div className={`w-full flex flex-col rounded-[20px] border transition-colors duration-200 
            ${isDarkMode ? 'bg-[#202020] border-neutral-700 focus-within:border-neutral-500' : 'bg-neutral-50 border-neutral-300 focus-within:border-neutral-500'} 
            ${!isBottomMode && !isMobileTyping ? 'shadow-sm' : ''}`}
        >

            {selectedImages.length > 0 && (
                <div className="flex items-center gap-3 px-4 pt-4 pb-0 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {selectedImages.map((imgUrl, idx) => (
                        <div key={idx} className={`relative w-24 h-24 rounded-xl border overflow-hidden shrink-0 group 
                            ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'}`}>
                            <img src={imgUrl} className="w-full h-full object-cover" alt="upload" />
                            <button
                                onClick={() => removeImage(idx)}
                                className="absolute top-1.5 right-1.5 bg-black/70 p-1.5 rounded-full text-white md:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={onFocus}
                className={`w-full bg-transparent resize-none outline-none px-4 pb-2 
                    ${selectedImages.length > 0 ? 'pt-3' : 'pt-4'} 
                    ${isBottomMode ? 'min-h-[50px]' : 'min-h-[70px]'} 
                    max-h-[150px] overflow-y-auto text-[14px] 
                    ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-neutral-800 placeholder:text-neutral-400'}
                    [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
                placeholder={isBottomMode ? "Ask a follow-up" : "Type / for search modes"}
            ></textarea>

            <div className="flex items-center justify-between px-2 pb-2">
                <div className="flex items-center">
                    <input type="file" multiple accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
                    <button onClick={() => fileInputRef.current.click()} className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-white' : 'hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900'}`}>
                        <Plus size={17} />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <div className="relative" ref={dropdownRef}>
                        <button onClick={() => setIsModelOpen(!isModelOpen)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-neutral-200' : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'}`}>
                            {selectedModel}
                            <ChevronDown size={12} className={`transition-transform duration-200 ${isModelOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isModelOpen && (
                            <div className={`absolute ${isBottomMode ? 'bottom-full mb-2' : 'bottom-full mb-2'} right-0 w-44 border rounded-xl overflow-hidden shadow-xl z-20 ${isDarkMode ? 'bg-[#202020] border-neutral-700' : 'bg-white border-neutral-200'}`}>
                                {dummyModels.map((model, idx) => (
                                    <div key={idx} onClick={() => { setSelectedModel(model); setIsModelOpen(false); }} className={`px-4 py-2.5 text-[11px] cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-100 text-neutral-800'} ${selectedModel === model ? (isDarkMode ? 'bg-[#2e2e2e]' : 'bg-neutral-100') : ''}`}>
                                        {model}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <button onClick={handleSubmit} disabled={!inputValue.trim() && selectedImages.length === 0} className={`w-[27px] h-[27px] rounded-full flex items-center justify-center transition-colors ${(inputValue.trim() || selectedImages.length > 0) ? (isDarkMode ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-800') : (isDarkMode ? 'bg-[#2e2e2e] text-neutral-600' : 'bg-neutral-200 text-neutral-400')} `}>
                        {isBottomMode ? <ArrowUp size={15} /> : <ArrowRight size={15} />}
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className={`flex-1 flex flex-col h-screen relative ${isDarkMode ? 'bg-[#121212] text-neutral-200' : 'bg-white text-neutral-800'}`}>

            {!isMobileTyping && (
                <div className={`md:hidden flex items-center p-4 border-b ${isDarkMode ? 'border-neutral-800 bg-[#191a1a]' : 'border-neutral-200 bg-white'}`}>
                    <button onClick={() => setIsMobileOpen(true)} className={`p-2 rounded-md transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-white' : 'hover:bg-neutral-200 text-neutral-900'}`}>
                        <Menu size={24} />
                    </button>
                    <span onClick={handleResetNew} className="ml-4 font-semibold text-base cursor-pointer">Perplexity UI</span>
                </div>
            )}

            <div className="flex-1 flex flex-col overflow-y-auto w-full">
                <div className={`flex-1 flex flex-col w-full max-w-[760px] mx-auto 
                    ${isSubmitted ? 'h-full' : (isMobileTyping ? 'px-4 pt-4' : 'p-4 md:p-8 md:justify-center md:mt-[-8vh]')}`}>

                    {isSubmitted && (
                        <div className="flex-1 w-full flex flex-col gap-8 overflow-y-auto pb-4 pt-4 md:pt-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                            
                            {/* MAIN LOGIC: Yahan hum chats array map kar rahe hain, tumhari UI ko bina change kiye */}
                            {currentChatId && chats[currentChatId]?.messages ? (
                                chats[currentChatId].messages.map((message) => (
                                    <div key={message.id} className="w-full flex flex-col gap-8">
                                        
                                        {message.role === 'user' ? (
                                            // USER MESSAGE UI
                                            <div className="flex justify-end w-full">
                                                <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
                                                    {message.content}
                                                </div>
                                            </div>
                                        ) : (
                                            // AI ANSWER UI
                                            <div className="flex flex-col gap-4 w-full">
                                                {/* <div className="flex items-center gap-3">
                                                    <div className="w-[28px] h-[28px] rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">AI</div>
                                                    <span className={`font-semibold text-[14px] ${isDarkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>Answer</span>
                                                </div> */}
                                                
                                                {/* ReactMarkdown laga diya gaya hai yahan */}
                                                
                                                <div className={`text-[13px] leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                                                    <ReactMarkdown
                                                        components={{
                                                            p: ({ children }) => <p className='mb-2 last:mb-0'>{children}</p>,
                                                            ul: ({ children }) => <ul className='mb-2 list-disc pl-5'>{children}</ul>,
                                                            ol: ({ children }) => <ol className='mb-2 list-decimal pl-5'>{children}</ol>,
                                                            code: ({ children }) => <code className='rounded bg-black/10 dark:bg-white/10 px-1 py-0.5'>{children}</code>,
                                                            pre: ({ children }) => <pre className='mb-2 overflow-x-auto rounded-xl bg-neutral-100 dark:bg-black/30 p-3'>{children}</pre>
                                                        }}
                                                        remarkPlugins={[remarkGfm]}
                                                    >
                                                        {message.content}
                                                    </ReactMarkdown>
                                                </div>

                                                {/* <div className={`flex items-center gap-1 mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                                                    <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Copy size={14} /></button>
                                                    <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Share size={14} /></button>
                                                    <div className="flex-1"></div>
                                                    <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsUp size={14} /></button>
                                                    <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsDown size={14} /></button>
                                                    <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><MoreHorizontal size={14} /></button>
                                                </div> */}
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                /* Agar chat abhi empty hai ya first message submit hua hai, tab ye dikhega */
                                submittedQuery && (
                                    <div className="flex justify-end w-full">
                                        <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
                                            {submittedQuery}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    )}

                    {!isSubmitted && !isMobileTyping && (
                        <div className="hidden md:flex flex-col items-start mb-6 w-full px-2">
                            <span className={`text-[13px] font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Search</span>
                            <h1 className="text-2xl md:text-3xl font-medium tracking-tight">What do you want to know?</h1>
                        </div>
                    )}

                    {!isSubmitted && isMobileTyping && (
                        <button onClick={() => setIsMobileTyping(false)} className={`md:hidden mb-4 p-2 -ml-2 rounded-full w-fit transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}>
                            <ArrowLeft size={20} />
                        </button>
                    )}

                    {!isSubmitted && !isMobileTyping && (
                        <div className="flex-1 md:hidden"></div>
                    )}

                    <div className={`${isSubmitted ? 'pt-2 mt-auto pb-4 md:pb-6' : 'w-full'}`}>
                        {renderInputBox(
                            isSubmitted,
                            () => {
                                if (!isSubmitted && window.innerWidth < 768) {
                                    setIsMobileTyping(true);
                                }
                            }
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MainContent;

// import React, { useState, useRef, useEffect } from 'react';
// import { Menu, Plus, ChevronDown, ArrowRight, ArrowUp, Copy, Share, ThumbsUp, ThumbsDown, MoreHorizontal, ArrowLeft, X } from 'lucide-react';
// import { useChat } from '../hook/useChat';
// import{ setCurrentChatId } from '../state/chat.slice'; // Redux action import kiya hai
// // Redux se useDispatch bhi import kiya hai taaki currentChatId ko null set kar sakein
// import { useSelector, useDispatch } from 'react-redux';
// // Markdown render karne ke liye imports
// import ReactMarkdown from 'react-markdown';
// import remarkGfm from 'remark-gfm';

// const MainContent = ({ setIsMobileOpen, isDarkMode, resetTrigger }) => {

//     const chat = useChat();
//     const dispatch = useDispatch(); // Dispatch initialize kiya

//     // Redux store se currentChatId aur chats dono nikal rahe hain
//     const currentChatId = useSelector(state => state.chat.currentChatId); 
//     const chats = useSelector(state => state.chat.chats); // <--- Yeh add kiya taaki messages map kar sakein
    
//     console.log(currentChatId, "currentChatId");
    
//     useEffect(() => { 
//         chat.handleGetChats();
//     }, []);

//     const [isModelOpen, setIsModelOpen] = useState(false);
//     const [selectedModel, setSelectedModel] = useState('Model');

//     const [inputValue, setInputValue] = useState('');
//     const [submittedQuery, setSubmittedQuery] = useState('');
//     const [selectedImages, setSelectedImages] = useState([]);

//     const [isSubmitted, setIsSubmitted] = useState(false);
//     const [isMobileTyping, setIsMobileTyping] = useState(false);

//     const dummyModels = ['Default Model', 'Advanced Model'];
//     const dropdownRef = useRef(null);
//     const fileInputRef = useRef(null);
//     const textareaRef = useRef(null);

//     useEffect(() => {
//         if (resetTrigger > 0) {
//             handleResetNew();
//         }
//     }, [resetTrigger]);

//     // Ek naya effect lagaya hai: Agar currentChatId change hota hai (jaise history se purani chat select ki), toh isSubmitted true ho jaye
//     useEffect(() => {
//         if (currentChatId) {
//             setIsSubmitted(true);
//         }
//     }, [currentChatId]);

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsModelOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);
 
//     useEffect(() => {
//         if (textareaRef.current) {
//             textareaRef.current.style.height = 'auto';
//             textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
//         }
//     }, [inputValue]);

//     const handleImageUpload = (e) => {
//         const files = Array.from(e.target.files);
//         const newImages = files.map(file => URL.createObjectURL(file));
//         setSelectedImages(prev => [...prev, ...newImages]);
//     };

//     const removeImage = (indexToRemove) => {
//         setSelectedImages(prev => prev.filter((_, index) => index !== indexToRemove));
//     };

//     const handleSubmit = () => {
//         if (inputValue.trim() || selectedImages.length > 0) {
//             setSubmittedQuery(inputValue.trim() || 'Attached an image');
//             setInputValue('');
//             setSelectedImages([]);
//             setIsSubmitted(true);
//             setIsMobileTyping(false);
//             setIsModelOpen(false);
//         }
//     };

//     const handleKeyDown = (e) => {
//         if (e.key === 'Enter' && !e.shiftKey) {
//             e.preventDefault();
//             handleSubmit();
//         }
//     };

//     // Naya chat start karne par sab kuch clear karke default state (shuruwat) par lane ke liye
//     const handleResetNew = () => {
//         setIsSubmitted(false);
//         setIsMobileTyping(false);
//         setInputValue('');
//         setSubmittedQuery('');
//         setSelectedImages([]);
        
//         // YAHAN LOGIC ADD KIYA HAI: New chat click hone par currentChatId ko null set kar do.
//         // NOTE: 'chat/setCurrentChatId' ko apne actual Redux action type ya action creator se replace kar lena.
//         dispatch(setCurrentChatId(null));
//     };

//     const renderInputBox = (isBottomMode, onFocus) => (
//         <div className={`w-full flex flex-col rounded-[20px] border transition-colors duration-200 
//             ${isDarkMode ? 'bg-[#202020] border-neutral-700 focus-within:border-neutral-500' : 'bg-neutral-50 border-neutral-300 focus-within:border-neutral-500'} 
//             ${!isBottomMode && !isMobileTyping ? 'shadow-sm' : ''}`}
//         >

//             {selectedImages.length > 0 && (
//                 <div className="flex items-center gap-3 px-4 pt-4 pb-0 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                     {selectedImages.map((imgUrl, idx) => (
//                         <div key={idx} className={`relative w-24 h-24 rounded-xl border overflow-hidden shrink-0 group 
//                             ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'}`}>
//                             <img src={imgUrl} className="w-full h-full object-cover" alt="upload" />
//                             <button
//                                 onClick={() => removeImage(idx)}
//                                 className="absolute top-1.5 right-1.5 bg-black/70 p-1.5 rounded-full text-white md:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
//                             >
//                                 <X size={12} />
//                             </button>
//                         </div>
//                     ))}
//                 </div>
//             )}

//             <textarea
//                 ref={textareaRef}
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 onKeyDown={handleKeyDown}
//                 onFocus={onFocus}
//                 className={`w-full bg-transparent resize-none outline-none px-4 pb-2 
//                     ${selectedImages.length > 0 ? 'pt-3' : 'pt-4'} 
//                     ${isBottomMode ? 'min-h-[50px]' : 'min-h-[70px]'} 
//                     max-h-[150px] overflow-y-auto text-[14px] 
//                     ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-neutral-800 placeholder:text-neutral-400'}
//                     [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
//                 placeholder={isBottomMode ? "Ask a follow-up" : "Type / for search modes"}
//             ></textarea>

//             <div className="flex items-center justify-between px-2 pb-2">
//                 <div className="flex items-center">
//                     <input type="file" multiple accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
//                     <button onClick={() => fileInputRef.current.click()} className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-white' : 'hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900'}`}>
//                         <Plus size={17} />
//                     </button>
//                 </div>

//                 <div className="flex items-center gap-2">
//                     <div className="relative" ref={dropdownRef}>
//                         <button onClick={() => setIsModelOpen(!isModelOpen)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-neutral-200' : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'}`}>
//                             {selectedModel}
//                             <ChevronDown size={12} className={`transition-transform duration-200 ${isModelOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         {isModelOpen && (
//                             <div className={`absolute ${isBottomMode ? 'bottom-full mb-2' : 'bottom-full mb-2'} right-0 w-44 border rounded-xl overflow-hidden shadow-xl z-20 ${isDarkMode ? 'bg-[#202020] border-neutral-700' : 'bg-white border-neutral-200'}`}>
//                                 {dummyModels.map((model, idx) => (
//                                     <div key={idx} onClick={() => { setSelectedModel(model); setIsModelOpen(false); }} className={`px-4 py-2.5 text-[11px] cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-100 text-neutral-800'} ${selectedModel === model ? (isDarkMode ? 'bg-[#2e2e2e]' : 'bg-neutral-100') : ''}`}>
//                                         {model}
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     <button onClick={handleSubmit} disabled={!inputValue.trim() && selectedImages.length === 0} className={`w-[27px] h-[27px] rounded-full flex items-center justify-center transition-colors ${(inputValue.trim() || selectedImages.length > 0) ? (isDarkMode ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-800') : (isDarkMode ? 'bg-[#2e2e2e] text-neutral-600' : 'bg-neutral-200 text-neutral-400')} `}>
//                         {isBottomMode ? <ArrowUp size={15} /> : <ArrowRight size={15} />}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <div className={`flex-1 flex flex-col h-screen relative ${isDarkMode ? 'bg-[#121212] text-neutral-200' : 'bg-white text-neutral-800'}`}>

//             {!isMobileTyping && (
//                 <div className={`md:hidden flex items-center p-4 border-b ${isDarkMode ? 'border-neutral-800 bg-[#191a1a]' : 'border-neutral-200 bg-white'}`}>
//                     <button onClick={() => setIsMobileOpen(true)} className={`p-2 rounded-md transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-white' : 'hover:bg-neutral-200 text-neutral-900'}`}>
//                         <Menu size={24} />
//                     </button>
//                     <span onClick={handleResetNew} className="ml-4 font-semibold text-base cursor-pointer">Perplexity UI</span>
//                 </div>
//             )}

//             <div className="flex-1 flex flex-col overflow-y-auto w-full">
//                 <div className={`flex-1 flex flex-col w-full max-w-[760px] mx-auto 
//                     ${isSubmitted ? 'h-full' : (isMobileTyping ? 'px-4 pt-4' : 'p-4 md:p-8 md:justify-center md:mt-[-8vh]')}`}>

//                     {isSubmitted && (
//                         <div className="flex-1 w-full flex flex-col gap-8 overflow-y-auto pb-4 pt-4 md:pt-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                            
//                             {/* MAIN LOGIC: Yahan hum chats array map kar rahe hain, tumhari UI ko bina change kiye */}
//                             {currentChatId && chats[currentChatId]?.messages ? (
//                                 chats[currentChatId].messages.map((message) => (
//                                     <div key={message.id} className="w-full flex flex-col gap-8">
                                        
//                                         {message.role === 'user' ? (
//                                             // USER MESSAGE UI
//                                             <div className="flex justify-end w-full">
//                                                 <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
//                                                     {message.content}
//                                                 </div>
//                                             </div>
//                                         ) : (
//                                             // AI ANSWER UI
//                                             <div className="flex flex-col gap-4 w-full">
//                                                 {/* <div className="flex items-center gap-3">
//                                                     <div className="w-[28px] h-[28px] rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">AI</div>
//                                                     <span className={`font-semibold text-[14px] ${isDarkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>Answer</span>
//                                                 </div> */}
                                                
//                                                 {/* ReactMarkdown laga diya gaya hai yahan */}

//                                                 <div className={`text-[13px] leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
//                                                     <ReactMarkdown
//                                                         components={{
//                                                             p: ({ children }) => <p className='mb-2 last:mb-0'>{children}</p>,
//                                                             ul: ({ children }) => <ul className='mb-2 list-disc pl-5'>{children}</ul>,
//                                                             ol: ({ children }) => <ol className='mb-2 list-decimal pl-5'>{children}</ol>,
//                                                             code: ({ children }) => <code className='rounded bg-black/10 dark:bg-white/10 px-1 py-0.5'>{children}</code>,
//                                                             pre: ({ children }) => <pre className='mb-2 overflow-x-auto rounded-xl bg-neutral-100 dark:bg-black/30 p-3'>{children}</pre>
//                                                         }}
//                                                         remarkPlugins={[remarkGfm]}
//                                                     >
//                                                         {message.content}
//                                                     </ReactMarkdown>
//                                                 </div>

//                                                 {/* <div className={`flex items-center gap-1 mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
//                                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Copy size={14} /></button>
//                                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Share size={14} /></button>
//                                                     <div className="flex-1"></div>
//                                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsUp size={14} /></button>
//                                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsDown size={14} /></button>
//                                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><MoreHorizontal size={14} /></button>
//                                                 </div> */}
//                                             </div>
//                                         )}
//                                     </div>
//                                 ))
//                             ) : (
//                                 /* Agar chat abhi empty hai ya first message submit hua hai, tab ye dikhega */
//                                 submittedQuery && (
//                                     <div className="flex justify-end w-full">
//                                         <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
//                                             {submittedQuery}
//                                         </div>
//                                     </div>
//                                 )
//                             )}
//                         </div>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="hidden md:flex flex-col items-start mb-6 w-full px-2">
//                             <span className={`text-[13px] font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Search</span>
//                             <h1 className="text-2xl md:text-3xl font-medium tracking-tight">What do you want to know?</h1>
//                         </div>
//                     )}

//                     {!isSubmitted && isMobileTyping && (
//                         <button onClick={() => setIsMobileTyping(false)} className={`md:hidden mb-4 p-2 -ml-2 rounded-full w-fit transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}>
//                             <ArrowLeft size={20} />
//                         </button>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="flex-1 md:hidden"></div>
//                     )}

//                     <div className={`${isSubmitted ? 'pt-2 mt-auto pb-4 md:pb-6' : 'w-full'}`}>
//                         {renderInputBox(
//                             isSubmitted,
//                             () => {
//                                 if (!isSubmitted && window.innerWidth < 768) {
//                                     setIsMobileTyping(true);
//                                 }
//                             }
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MainContent;

// import React, { useState, useRef, useEffect } from 'react';
// import { Menu, Plus, ChevronDown, ArrowRight, ArrowUp, Copy, Share, ThumbsUp, ThumbsDown, MoreHorizontal, ArrowLeft, X } from 'lucide-react';
// import { useChat } from '../hook/useChat';
// import { useSelector } from 'react-redux';

// const MainContent = ({ setIsMobileOpen, isDarkMode, resetTrigger }) => {

//     // Chat ka logic aur backend calls handle karne ke liye custom hook
//     const chat = useChat();
//   const chats = useSelector((state) => state.chat.chats)
//   const currentChatId = useSelector((state) => state.chat.currentChatId)

//     // Redux store se chats ko fetch kar rahe hain
//     // Model wala dropdown khula hai ya band, aur kaunsa model select hua hai uske liye state
    
//   useEffect(() => { 
//     chat.handleGetChats()
//   }, [])


//     const [isModelOpen, setIsModelOpen] = useState(false);
//     const [selectedModel, setSelectedModel] = useState('Model');

//     // User ne input mein kya likha, submit hone ke baad kya query thi, aur jo images select ki unko store karne ke liye
//     const [inputValue, setInputValue] = useState('');
//     const [submittedQuery, setSubmittedQuery] = useState('');
//     const [selectedImages, setSelectedImages] = useState([]);

//     // UI ki state check karne ke liye: kya message submit ho gaya hai? Ya mobile view mein user type kar raha hai?
//     const [isSubmitted, setIsSubmitted] = useState(false);
//     const [isMobileTyping, setIsMobileTyping] = useState(false);

//     // Dropdown ke dummy options aur HTML elements (div, input, textarea) ko directly access karne ke liye refs
//     const dummyModels = ['Default Model', 'Advanced Model'];
//     const dropdownRef = useRef(null);
//     const fileInputRef = useRef(null);
//     const textareaRef = useRef(null);

//     // Jab bhi 'resetTrigger' prop change ho, toh purani chat hata kar nayi chat jaisa sab reset karne ke liye
//     useEffect(() => {
//         if (resetTrigger > 0) {
//             handleResetNew();
//         }
//     }, [resetTrigger]);

//     // Agar model dropdown khula hai aur user bahar kahin click kar de, toh dropdown band karne ka logic
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsModelOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);
 
//     // Jaise-jaise user lamba text likhta hai, input box (textarea) ki height apne aap adjust (badi) karne ke liye
//     useEffect(() => {
//         if (textareaRef.current) {
//             textareaRef.current.style.height = 'auto';
//             textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
//         }
//     }, [inputValue]);

//     // User jab computer/phone se photo upload karta hai, toh unhe local URL mein convert karke screen par dikhane ke liye
//     const handleImageUpload = (e) => {
//         const files = Array.from(e.target.files);
//         const newImages = files.map(file => URL.createObjectURL(file));
//         setSelectedImages(prev => [...prev, ...newImages]);
//     };

//     // Jo image select kar li hai, cross (X) pe click karke usko preview list se hatane (delete karne) ke liye
//     const removeImage = (indexToRemove) => {
//         setSelectedImages(prev => prev.filter((_, index) => index !== indexToRemove));
//     };

//     // Message bhejne waale button (Submit) pe click karne par state update karne aur text clear karne ke liye
//     const handleSubmit = () => {
//         if (inputValue.trim() || selectedImages.length > 0) {
//             setSubmittedQuery(inputValue.trim() || 'Attached an image');
//             setInputValue('');
//             setSelectedImages([]);
//             setIsSubmitted(true);
//             setIsMobileTyping(false);
//             setIsModelOpen(false);
//         }
//     };

//     // Keyboard par 'Enter' dabane se message send ho jaye (bina Submit button dabaye), par Shift+Enter se nayi line aaye
//     const handleKeyDown = (e) => {
//         if (e.key === 'Enter' && !e.shiftKey) {
//             e.preventDefault();
//             handleSubmit();
//         }
//     };

//     // Naya chat start karne par sab kuch clear karke default state (shuruwat) par lane ke liye
//     const handleResetNew = () => {
//         setIsSubmitted(false);
//         setIsMobileTyping(false);
//         setInputValue('');
//         setSubmittedQuery('');
//         setSelectedImages([]);
//     };

//     // ================= REUSABLE INPUT COMPONENT =================
//     // Yeh ek function bana diya hai jo input box ka pura UI render karta hai, taaki ek hi code ko alag-alag jagah (bottom mode/normal mode) use kar sakein
//     const renderInputBox = (isBottomMode, onFocus) => (
//         <div className={`w-full flex flex-col rounded-[20px] border transition-colors duration-200 
//             ${isDarkMode ? 'bg-[#202020] border-neutral-700 focus-within:border-neutral-500' : 'bg-neutral-50 border-neutral-300 focus-within:border-neutral-500'} 
//             ${!isBottomMode && !isMobileTyping ? 'shadow-sm' : ''}`}
//         >

//             {/* Images Preview: -14% smaller */}
//             {selectedImages.length > 0 && (
//                 <div
//                     className="flex items-center gap-3 px-4 pt-4 pb-0 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
//                 >
//                     {selectedImages.map((imgUrl, idx) => (
//                         <div key={idx} className={`relative w-24 h-24 rounded-xl border overflow-hidden shrink-0 group 
//                             ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'}`}>
//                             <img src={imgUrl} className="w-full h-full object-cover" alt="upload" />
//                             <button
//                                 onClick={() => removeImage(idx)}
//                                 className="absolute top-1.5 right-1.5 bg-black/70 p-1.5 rounded-full text-white md:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
//                             >
//                                 <X size={12} />
//                             </button>
//                         </div>
//                     ))}
//                 </div>
//             )}

//             {/* Textarea */}
//             <textarea
//                 ref={textareaRef}
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 onKeyDown={handleKeyDown}
//                 onFocus={onFocus}
//                 className={`w-full bg-transparent resize-none outline-none px-4 pb-2 
//                     ${selectedImages.length > 0 ? 'pt-3' : 'pt-4'} 
//                     ${isBottomMode ? 'min-h-[50px]' : 'min-h-[70px]'} 
//                     max-h-[150px] overflow-y-auto text-[14px] 
//                     ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-neutral-800 placeholder:text-neutral-400'}
//                     [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
//                 placeholder={isBottomMode ? "Ask a follow-up" : "Type / for search modes"}
//             ></textarea>

//             <div className="flex items-center justify-between px-2 pb-2">
//                 <div className="flex items-center">
//                     <input
//                         type="file"
//                         multiple
//                         accept="image/*"
//                         ref={fileInputRef}
//                         className="hidden"
//                         onChange={handleImageUpload}
//                     />
//                     <button
//                         onClick={() => fileInputRef.current.click()}
//                         className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-white' : 'hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900'}`}
//                     >
//                         <Plus size={17} />
//                     </button>
//                 </div>

//                 <div className="flex items-center gap-2">
//                     <div className="relative" ref={dropdownRef}>
//                         <button
//                             onClick={() => setIsModelOpen(!isModelOpen)}
//                             className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-neutral-200' : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'}`}
//                         >
//                             {selectedModel}
//                             <ChevronDown size={12} className={`transition-transform duration-200 ${isModelOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         {isModelOpen && (
//                             <div className={`absolute ${isBottomMode ? 'bottom-full mb-2' : 'bottom-full mb-2'} right-0 w-44 border rounded-xl overflow-hidden shadow-xl z-20 ${isDarkMode ? 'bg-[#202020] border-neutral-700' : 'bg-white border-neutral-200'}`}>
//                                 {dummyModels.map((model, idx) => (
//                                     <div
//                                         key={idx}
//                                         onClick={() => { setSelectedModel(model); setIsModelOpen(false); }}
//                                         className={`px-4 py-2.5 text-[11px] cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-100 text-neutral-800'} ${selectedModel === model ? (isDarkMode ? 'bg-[#2e2e2e]' : 'bg-neutral-100') : ''}`}
//                                     >
//                                         {model}
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     <button
//                         onClick={handleSubmit}
//                         disabled={!inputValue.trim() && selectedImages.length === 0}
//                         className={`w-[27px] h-[27px] rounded-full flex items-center justify-center transition-colors 
//                             ${(inputValue.trim() || selectedImages.length > 0)
//                                 ? (isDarkMode ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-800')
//                                 : (isDarkMode ? 'bg-[#2e2e2e] text-neutral-600' : 'bg-neutral-200 text-neutral-400')} `}
//                     >
//                         {isBottomMode ? <ArrowUp size={15} /> : <ArrowRight size={15} />}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <div className={`flex-1 flex flex-col h-screen relative ${isDarkMode ? 'bg-[#121212] text-neutral-200' : 'bg-white text-neutral-800'}`}>

//             {!isMobileTyping && (
//                 <div className={`md:hidden flex items-center p-4 border-b ${isDarkMode ? 'border-neutral-800 bg-[#191a1a]' : 'border-neutral-200 bg-white'}`}>
//                     <button onClick={() => setIsMobileOpen(true)} className={`p-2 rounded-md transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-white' : 'hover:bg-neutral-200 text-neutral-900'}`}>
//                         <Menu size={24} />
//                     </button>
//                     <span onClick={handleResetNew} className="ml-4 font-semibold text-base cursor-pointer">Perplexity UI</span>
//                 </div>
//             )}

//             <div className="flex-1 flex flex-col overflow-y-auto w-full">
//                 <div className={`flex-1 flex flex-col w-full max-w-[760px] mx-auto 
//                     ${isSubmitted ? 'h-full' : (isMobileTyping ? 'px-4 pt-4' : 'p-4 md:p-8 md:justify-center md:mt-[-8vh]')}`}>

//                     {isSubmitted && (
//                         <div className="flex-1 w-full flex flex-col gap-8 overflow-y-auto pb-4 pt-4 md:pt-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                             <div className="flex justify-end w-full">
//                                 <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
//                                     {submittedQuery}
//                                 </div>
//                             </div>

//                             <div className="flex flex-col gap-4 w-full">
//                                 <div className="flex items-center gap-3">
//                                     <div className="w-[28px] h-[28px] rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">AI</div>
//                                     <span className={`font-semibold text-[14px] ${isDarkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>Answer</span>
//                                 </div>
//                                 <div className={`text-[13px] leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
//                                     <p>Hey Sandeep — kya haal hai? 😉 Kaise madad karoon aaj? Coding, board prep, ya kuch aur?</p>
//                                 </div>

//                                 <div className={`flex items-center gap-1 mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Copy size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Share size={14} /></button>
//                                     <div className="flex-1"></div>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsUp size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsDown size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><MoreHorizontal size={14} /></button>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="hidden md:flex flex-col items-start mb-6 w-full px-2">
//                             <span className={`text-[13px] font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Search</span>
//                             <h1 className="text-2xl md:text-3xl font-medium tracking-tight">What do you want to know?</h1>
//                         </div>
//                     )}

//                     {!isSubmitted && isMobileTyping && (
//                         <button onClick={() => setIsMobileTyping(false)} className={`md:hidden mb-4 p-2 -ml-2 rounded-full w-fit transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}>
//                             <ArrowLeft size={20} />
//                         </button>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="flex-1 md:hidden"></div>
//                     )}

//                     <div className={`${isSubmitted ? 'pt-2 mt-auto pb-4 md:pb-6' : 'w-full'}`}>
//                         {renderInputBox(
//                             isSubmitted,
//                             () => {
//                                 if (!isSubmitted && window.innerWidth < 768) {
//                                     setIsMobileTyping(true);
//                                 }
//                             }
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MainContent;


// import React, { useState, useRef, useEffect } from 'react';
// import { Menu, Plus, ChevronDown, ArrowRight, ArrowUp, Copy, Share, ThumbsUp, ThumbsDown, MoreHorizontal, ArrowLeft, X } from 'lucide-react';
// import { useChat } from '../hook/useChat';
// const MainContent = ({ setIsMobileOpen, isDarkMode, resetTrigger }) => {

//     const chat = useChat();

//     const [isModelOpen, setIsModelOpen] = useState(false);
//     const [selectedModel, setSelectedModel] = useState('Model');

//     const [inputValue, setInputValue] = useState('');
//     const [submittedQuery, setSubmittedQuery] = useState('');
//     const [selectedImages, setSelectedImages] = useState([]);

//     const [isSubmitted, setIsSubmitted] = useState(false);
//     const [isMobileTyping, setIsMobileTyping] = useState(false);

//     const dummyModels = ['Default Model', 'Advanced Model'];
//     const dropdownRef = useRef(null);
//     const fileInputRef = useRef(null);
//     const textareaRef = useRef(null);

//     useEffect(() => {
//         if (resetTrigger > 0) {
//             handleResetNew();
//         }
//     }, [resetTrigger]);

//    //for model dropdown 

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsModelOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);
 
//     // for message box auto resize
//     useEffect(() => {
//         if (textareaRef.current) {
//             textareaRef.current.style.height = 'auto';
//             textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
//         }
//     }, [inputValue]);

//     const handleImageUpload = (e) => {
//         const files = Array.from(e.target.files);
//         const newImages = files.map(file => URL.createObjectURL(file));
//         setSelectedImages(prev => [...prev, ...newImages]);
//     };

//     const removeImage = (indexToRemove) => {
//         setSelectedImages(prev => prev.filter((_, index) => index !== indexToRemove));
//     };

//     const handleSubmit = () => {
//         if (inputValue.trim() || selectedImages.length > 0) {
//             setSubmittedQuery(inputValue.trim() || 'Attached an image');
//             setInputValue('');
//             setSelectedImages([]);
//             setIsSubmitted(true);
//             setIsMobileTyping(false);
//             setIsModelOpen(false);
//         }
//     };

//     const handleKeyDown = (e) => {
//         if (e.key === 'Enter' && !e.shiftKey) {
//             e.preventDefault();
//             handleSubmit();
//         }
//     };

//     const handleResetNew = () => {
//         setIsSubmitted(false);
//         setIsMobileTyping(false);
//         setInputValue('');
//         setSubmittedQuery('');
//         setSelectedImages([]);
//     };

//     // ================= REUSABLE INPUT COMPONENT =================
//     const renderInputBox = (isBottomMode, onFocus) => (
//         <div className={`w-full flex flex-col rounded-[20px] border transition-colors duration-200 
//             ${isDarkMode ? 'bg-[#202020] border-neutral-700 focus-within:border-neutral-500' : 'bg-neutral-50 border-neutral-300 focus-within:border-neutral-500'} 
//             ${!isBottomMode && !isMobileTyping ? 'shadow-sm' : ''}`}
//         >

//             {/* Images Preview: -14% smaller */}
//             {selectedImages.length > 0 && (
//                 <div
//                     className="flex items-center gap-3 px-4 pt-4 pb-0 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
//                 >
//                     {selectedImages.map((imgUrl, idx) => (
//                         <div key={idx} className={`relative w-24 h-24 rounded-xl border overflow-hidden shrink-0 group 
//                             ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'}`}>
//                             <img src={imgUrl} className="w-full h-full object-cover" alt="upload" />
//                             <button
//                                 onClick={() => removeImage(idx)}
//                                 className="absolute top-1.5 right-1.5 bg-black/70 p-1.5 rounded-full text-white md:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
//                             >
//                                 <X size={12} />
//                             </button>
//                         </div>
//                     ))}
//                 </div>
//             )}

//             {/* Textarea */}
//             <textarea
//                 ref={textareaRef}
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 onKeyDown={handleKeyDown}
//                 onFocus={onFocus}
//                 className={`w-full bg-transparent resize-none outline-none px-4 pb-2 
//                     ${selectedImages.length > 0 ? 'pt-3' : 'pt-4'} 
//                     ${isBottomMode ? 'min-h-[50px]' : 'min-h-[70px]'} 
//                     max-h-[150px] overflow-y-auto text-[14px] 
//                     ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-neutral-800 placeholder:text-neutral-400'}
//                     [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
//                 placeholder={isBottomMode ? "Ask a follow-up" : "Type / for search modes"}
//             ></textarea>

//             <div className="flex items-center justify-between px-2 pb-2">
//                 <div className="flex items-center">
//                     <input
//                         type="file"
//                         multiple
//                         accept="image/*"
//                         ref={fileInputRef}
//                         className="hidden"
//                         onChange={handleImageUpload}
//                     />
//                     <button
//                         onClick={() => fileInputRef.current.click()}
//                         className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-white' : 'hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900'}`}
//                     >
//                         <Plus size={17} />
//                     </button>
//                 </div>

//                 <div className="flex items-center gap-2">
//                     <div className="relative" ref={dropdownRef}>
//                         <button
//                             onClick={() => setIsModelOpen(!isModelOpen)}
//                             className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-400 hover:text-neutral-200' : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'}`}
//                         >
//                             {selectedModel}
//                             <ChevronDown size={12} className={`transition-transform duration-200 ${isModelOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         {isModelOpen && (
//                             <div className={`absolute ${isBottomMode ? 'bottom-full mb-2' : 'bottom-full mb-2'} right-0 w-44 border rounded-xl overflow-hidden shadow-xl z-20 ${isDarkMode ? 'bg-[#202020] border-neutral-700' : 'bg-white border-neutral-200'}`}>
//                                 {dummyModels.map((model, idx) => (
//                                     <div
//                                         key={idx}
//                                         onClick={() => { setSelectedModel(model); setIsModelOpen(false); }}
//                                         className={`px-4 py-2.5 text-[11px] cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-neutral-200' : 'hover:bg-neutral-100 text-neutral-800'} ${selectedModel === model ? (isDarkMode ? 'bg-[#2e2e2e]' : 'bg-neutral-100') : ''}`}
//                                     >
//                                         {model}
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     <button
//                         onClick={handleSubmit}
//                         disabled={!inputValue.trim() && selectedImages.length === 0}
//                         className={`w-[27px] h-[27px] rounded-full flex items-center justify-center transition-colors 
//                             ${(inputValue.trim() || selectedImages.length > 0)
//                                 ? (isDarkMode ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-800')
//                                 : (isDarkMode ? 'bg-[#2e2e2e] text-neutral-600' : 'bg-neutral-200 text-neutral-400')} `}
//                     >
//                         {isBottomMode ? <ArrowUp size={15} /> : <ArrowRight size={15} />}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <div className={`flex-1 flex flex-col h-screen relative ${isDarkMode ? 'bg-[#121212] text-neutral-200' : 'bg-white text-neutral-800'}`}>

//             {!isMobileTyping && (
//                 <div className={`md:hidden flex items-center p-4 border-b ${isDarkMode ? 'border-neutral-800 bg-[#191a1a]' : 'border-neutral-200 bg-white'}`}>
//                     <button onClick={() => setIsMobileOpen(true)} className={`p-2 rounded-md transition-colors ${isDarkMode ? 'hover:bg-[#2e2e2e] text-white' : 'hover:bg-neutral-200 text-neutral-900'}`}>
//                         <Menu size={24} />
//                     </button>
//                     <span onClick={handleResetNew} className="ml-4 font-semibold text-base cursor-pointer">Perplexity UI</span>
//                 </div>
//             )}

//             <div className="flex-1 flex flex-col overflow-y-auto w-full">
//                 <div className={`flex-1 flex flex-col w-full max-w-[760px] mx-auto 
//                     ${isSubmitted ? 'h-full' : (isMobileTyping ? 'px-4 pt-4' : 'p-4 md:p-8 md:justify-center md:mt-[-8vh]')}`}>

//                     {isSubmitted && (
//                         <div className="flex-1 w-full flex flex-col gap-8 overflow-y-auto pb-4 pt-4 md:pt-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                             <div className="flex justify-end w-full">
//                                 <div className={`px-4 py-2.5 rounded-2xl text-[13px] ${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-100 text-neutral-900'} max-w-[80%]`}>
//                                     {submittedQuery}
//                                 </div>
//                             </div>

//                             <div className="flex flex-col gap-4 w-full">
//                                 <div className="flex items-center gap-3">
//                                     <div className="w-[28px] h-[28px] rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">AI</div>
//                                     <span className={`font-semibold text-[14px] ${isDarkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>Answer</span>
//                                 </div>
//                                 <div className={`text-[13px] leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
//                                     <p>Hey Sandeep — kya haal hai? 😉 Kaise madad karoon aaj? Coding, board prep, ya kuch aur?</p>
//                                 </div>

//                                 <div className={`flex items-center gap-1 mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Copy size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><Share size={14} /></button>
//                                     <div className="flex-1"></div>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsUp size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><ThumbsDown size={14} /></button>
//                                     <button className={`p-1.5 rounded-md hover:${isDarkMode ? 'bg-[#2e2e2e] text-white' : 'bg-neutral-200 text-black'}`}><MoreHorizontal size={14} /></button>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="hidden md:flex flex-col items-start mb-6 w-full px-2">
//                             <span className={`text-[13px] font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Search</span>
//                             <h1 className="text-2xl md:text-3xl font-medium tracking-tight">What do you want to know?</h1>
//                         </div>
//                     )}

//                     {!isSubmitted && isMobileTyping && (
//                         <button onClick={() => setIsMobileTyping(false)} className={`md:hidden mb-4 p-2 -ml-2 rounded-full w-fit transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-[#2e2e2e]' : 'text-neutral-600 hover:bg-neutral-200'}`}>
//                             <ArrowLeft size={20} />
//                         </button>
//                     )}

//                     {!isSubmitted && !isMobileTyping && (
//                         <div className="flex-1 md:hidden"></div>
//                     )}

//                     <div className={`${isSubmitted ? 'pt-2 mt-auto pb-4 md:pb-6' : 'w-full'}`}>
//                         {renderInputBox(
//                             isSubmitted,
//                             () => {
//                                 if (!isSubmitted && window.innerWidth < 768) {
//                                     setIsMobileTyping(true);
//                                 }
//                             }
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MainContent;