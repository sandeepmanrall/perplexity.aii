
import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../hook/useAuth'
import { useSelector } from 'react-redux'
import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx' 

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const user = useSelector(state => state.auth.user)
    const loading = useSelector(state => state.auth.loading)

    const { handleLogin } = useAuth()
    const navigate = useNavigate()

    const submitForm = async (event) => {
        event.preventDefault()

        const payload = {
            email,
            password,
        }

        const sucess = await handleLogin(payload)
        if (sucess) navigate("/")
    }

    if (!loading && user) {
        return <Navigate to="/" replace />
    }

    return (
        <section className="min-h-screen bg-[#09090b] flex items-center justify-center p-4 font-sans antialiased">
            <div className="w-full max-w-[340px] bg-[#121215] border border-white/[0.06] rounded-2xl p-6 shadow-2xl shadow-black/80 backdrop-blur-xl relative overflow-hidden">
                
                {/* Subtle soft green ambient glow from behind */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#31b8c6]/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#31b8c6] shrink-0">
                                <path d="M5.73486 2L11.4299 7.24715V7.24595V2.01211H12.5385V7.27063L18.2591 2V7.98253H20.6078V16.6118H18.2663V21.9389L12.5385 16.9066V21.9967H11.4299V16.9896L5.74131 22V16.6118H3.39258V7.98253H5.73486V2ZM10.5942 9.0776H4.50118V15.5167H5.73992V13.4856L10.5942 9.0776ZM6.84986 13.9715V19.5565L11.4299 15.5225V9.81146L6.84986 13.9715ZM12.5704 15.4691L17.1577 19.4994V16.6118H17.1518V13.9663L12.5704 9.80608V15.4691ZM18.2663 15.5167H19.4992V9.0776H13.4516L18.2663 13.4399V15.5167ZM17.1505 7.98253V4.51888L13.3911 7.98253H17.1505ZM10.6028 7.98253L6.84346 4.51888V7.98253H10.6028Z" />
                            </svg>
                            <span className="text-[10px] font-medium uppercase tracking-widest text-[#31b8c6]">Perplexity AI</span>
                        </div>
                        <h1 className="text-xl font-semibold text-zinc-100 tracking-tight">
                            Where knowledge begins.
                        </h1>
                        <p className="text-[12px] text-zinc-400 mt-1">
                            Sign in to sync your search sessions and explore deeper.
                        </p>
                    </div>

                    <form onSubmit={submitForm} className="space-y-3.5">
                        <div>
                            <label htmlFor="email" className="block text-[11px] font-medium text-zinc-400 mb-1">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="name@example.com"
                                required
                                className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-[11px] font-medium text-zinc-400 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-1 bg-[#31b8c6] hover:bg-[#289da9] text-zinc-950 font-medium py-2 rounded-lg text-xs transition-all duration-200 shadow-lg shadow-[#31b8c6]/10 active:scale-[0.98]"
                        >
                            Continue
                        </button>
                    </form>

                    <div className="relative my-4 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/[0.06]"></div>
                        </div>
                        <span className="relative bg-[#121215] px-2 text-[10px] text-zinc-500 uppercase tracking-widest">or</span>
                    </div>

                    <ContinueWithGoogle />

                    <p className="mt-5 text-center text-[11px] text-zinc-500">
                        New to Perplexity?{' '}
                        <Link to="/register" className="font-medium text-[#31b8c6] hover:underline">
                            Create account
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Login


// import React, { useState } from 'react'
// import { Link, useNavigate, Navigate } from 'react-router-dom'
// import { useAuth } from '../hook/useAuth'
// import { useSelector } from 'react-redux'
// import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx' 

// const Login = () => {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const user = useSelector(state => state.auth.user)
//     const loading = useSelector(state => state.auth.loading)

//     const { handleLogin } = useAuth()
//     const navigate = useNavigate()

//     const submitForm = async (event) => {
//         event.preventDefault()

//         const payload = {
//             email,
//             password,
//         }

//         const sucess = await handleLogin(payload)
//         if (sucess) navigate("/")
//     }

//     if (!loading && user) {
//         return <Navigate to="/" replace />
//     }

//     return (
//         <section className="min-h-screen bg-[#09090b] flex items-center justify-center p-4 font-sans antialiased">
//             <div className="w-full max-w-[340px] bg-[#121215] border border-white/[0.06] rounded-2xl p-6 shadow-2xl shadow-black/80 backdrop-blur-xl relative overflow-hidden">
                
//                 {/* Subtle soft green ambient glow from behind */}
//                 <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#31b8c6]/10 rounded-full blur-3xl pointer-events-none"></div>

//                 <div className="relative z-10">
//                     <div className="mb-6">
//                         <div className="flex items-center gap-2 mb-2">
//                             <span className="w-2 h-2 rounded-full bg-[#31b8c6] animate-pulse"></span>
//                             <span className="text-[10px] font-medium uppercase tracking-widest text-[#31b8c6]">Perplexity AI</span>
//                         </div>
//                         <h1 className="text-xl font-semibold text-zinc-100 tracking-tight">
//                             Where knowledge begins.
//                         </h1>
//                         <p className="text-[12px] text-zinc-400 mt-1">
//                             Sign in to sync your search sessions and explore deeper.
//                         </p>
//                     </div>

//                     <form onSubmit={submitForm} className="space-y-3.5">
//                         <div>
//                             <label htmlFor="email" className="block text-[11px] font-medium text-zinc-400 mb-1">
//                                 Email
//                             </label>
//                             <input
//                                 id="email"
//                                 type="email"
//                                 value={email}
//                                 onChange={(event) => setEmail(event.target.value)}
//                                 placeholder="name@example.com"
//                                 required
//                                 className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
//                             />
//                         </div>

//                         <div>
//                             <label htmlFor="password" className="block text-[11px] font-medium text-zinc-400 mb-1">
//                                 Password
//                             </label>
//                             <input
//                                 id="password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(event) => setPassword(event.target.value)}
//                                 placeholder="••••••••"
//                                 required
//                                 className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
//                             />
//                         </div>

//                         <button
//                             type="submit"
//                             className="w-full mt-1 bg-[#31b8c6] hover:bg-[#289da9] text-zinc-950 font-medium py-2 rounded-lg text-xs transition-all duration-200 shadow-lg shadow-[#31b8c6]/10 active:scale-[0.98]"
//                         >
//                             Continue
//                         </button>
//                     </form>

//                     <div className="relative my-4 flex items-center justify-center">
//                         <div className="absolute inset-0 flex items-center">
//                             <div className="w-full border-t border-white/[0.06]"></div>
//                         </div>
//                         <span className="relative bg-[#121215] px-2 text-[10px] text-zinc-500 uppercase tracking-widest">or</span>
//                     </div>

//                     <ContinueWithGoogle />

//                     <p className="mt-5 text-center text-[11px] text-zinc-500">
//                         New to Perplexity?{' '}
//                         <Link to="/register" className="font-medium text-[#31b8c6] hover:underline">
//                             Create account
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Login

// import React, { useState } from 'react'
// import { Link, useNavigate, Navigate } from 'react-router-dom'
// import { useAuth } from '../hook/useAuth'
// import { useSelector } from 'react-redux'
// import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx' 

// const Login = () => {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const user = useSelector(state => state.auth.user)
//     const loading = useSelector(state => state.auth.loading)

//     const { handleLogin } = useAuth()
//     const navigate = useNavigate()

//     const submitForm = async (event) => {
//         event.preventDefault()

//         const payload = {
//             email,
//             password,
//         }

//         const sucess = await handleLogin(payload)
//         if (sucess) navigate("/")
//     }

//     if (!loading && user) {
//         return <Navigate to="/" replace />
//     }

//     return (
//         <section className="min-h-screen bg-[#09090b] flex items-center justify-center p-4 font-sans antialiased">
//             <div className="w-full max-w-[340px] bg-[#121215] border border-white/[0.06] rounded-2xl p-6 shadow-2xl shadow-black/80 backdrop-blur-xl relative overflow-hidden">
                
//                 {/* Subtle soft green ambient glow from behind */}
//                 <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#31b8c6]/10 rounded-full blur-3xl pointer-events-none"></div>

//                 <div className="relative z-10">
//                     <div className="mb-6">
//                         <h1 className="text-xl font-semibold text-zinc-100 tracking-tight">
//                             Welcome Back
//                         </h1>
//                         <p className="text-[12px] text-zinc-400 mt-0.5">
//                             Enter your credentials to access your account.
//                         </p>
//                     </div>

//                     <form onSubmit={submitForm} className="space-y-3.5">
//                         <div>
//                             <label htmlFor="email" className="block text-[11px] font-medium text-zinc-400 mb-1">
//                                 Email
//                             </label>
//                             <input
//                                 id="email"
//                                 type="email"
//                                 value={email}
//                                 onChange={(event) => setEmail(event.target.value)}
//                                 placeholder="name@example.com"
//                                 required
//                                 className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
//                             />
//                         </div>

//                         <div>
//                             <label htmlFor="password" className="block text-[11px] font-medium text-zinc-400 mb-1">
//                                 Password
//                             </label>
//                             <input
//                                 id="password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(event) => setPassword(event.target.value)}
//                                 placeholder="••••••••"
//                                 required
//                                 className="w-full bg-[#18181b] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-200 focus:border-[#31b8c6]/60 focus:bg-[#1a1a1e]"
//                             />
//                         </div>

//                         <button
//                             type="submit"
//                             className="w-full mt-1 bg-[#31b8c6] hover:bg-[#289da9] text-zinc-950 font-medium py-2 rounded-lg text-xs transition-all duration-200 shadow-lg shadow-[#31b8c6]/10 active:scale-[0.98]"
//                         >
//                             Sign In
//                         </button>
//                     </form>

//                     <div className="relative my-4 flex items-center justify-center">
//                         <div className="absolute inset-0 flex items-center">
//                             <div className="w-full border-t border-white/[0.06]"></div>
//                         </div>
//                         <span className="relative bg-[#121215] px-2 text-[10px] text-zinc-500 uppercase tracking-widest">or</span>
//                     </div>

//                     <ContinueWithGoogle />

//                     <p className="mt-5 text-center text-[11px] text-zinc-500">
//                         Don't have an account?{' '}
//                         <Link to="/register" className="font-medium text-[#31b8c6] hover:underline">
//                             Register
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Login



// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router'
// import { useAuth } from '../hook/useAuth'
// import { useSelector } from 'react-redux'
// import { Navigate } from 'react-router'
// import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx'

// const Login = () => {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const user = useSelector(state => state.auth.user)
//     const loading = useSelector(state => state.auth.loading)

//     const { handleLogin } = useAuth()
//     const navigate = useNavigate()

//     const submitForm = async (event) => {
//         event.preventDefault()

//         const payload = {
//             email,
//             password,
//         }

//         const sucess = await handleLogin(payload)
//         if (sucess) navigate("/")
//     }

//     if (!loading && user) {
//         return <Navigate to="/" replace />
//     }

//     return (
//         <section className="min-h-screen bg-zinc-950 px-4 py-8 text-zinc-100 flex items-center justify-center font-sans">
//             <div className="w-full max-w-[380px] rounded-xl border border-[#31b8c6]/40 bg-zinc-900/70 p-6 shadow-xl shadow-black/50 backdrop-blur">
//                 <h1 className="text-2xl font-bold text-[#31b8c6]">
//                     Welcome Back
//                 </h1>
//                 <p className="mt-1 text-xs text-zinc-400">
//                     Sign in with your email and password.
//                 </p>

//                 <form onSubmit={submitForm} className="mt-6 space-y-4">
//                     <div>
//                         <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-zinc-300">
//                             Email
//                         </label>
//                         <input
//                             id="email"
//                             type="email"
//                             value={email}
//                             onChange={(event) => setEmail(event.target.value)}
//                             placeholder="you@example.com"
//                             required
//                             className="w-full rounded-lg border border-zinc-700 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-[#31b8c6] focus:shadow-[0_0_0_2px_rgba(49,184,198,0.25)]"
//                         />
//                     </div>

//                     <div>
//                         <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-zinc-300">
//                             Password
//                         </label>
//                         <input
//                             id="password"
//                             type="password"
//                             value={password}
//                             onChange={(event) => setPassword(event.target.value)}
//                             placeholder="Enter your password"
//                             required
//                             className="w-full rounded-lg border border-zinc-700 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-[#31b8c6] focus:shadow-[0_0_0_2px_rgba(49,184,198,0.25)]"
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         className="w-full rounded-lg bg-[#31b8c6] px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-[#45c7d4] focus:outline-none"
//                     >
//                         Login
//                     </button>
//                 </form>

//                 <ContinueWithGoogle />

//                 <p className="mt-5 text-center text-xs text-zinc-400">
//                     Don&apos;t have an account?{' '}
//                     <Link to="/register" className="font-semibold text-[#31b8c6] transition hover:text-[#45c7d4]">
//                         Register
//                     </Link>
//                 </p>
//             </div>
//         </section>
//     )
// }

// export default Login



// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router'
// import { useAuth } from '../hook/useAuth'
// import { useSelector } from 'react-redux'
// import { Navigate } from 'react-router'
// import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx'

// const Login = () => {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const user = useSelector(state => state.auth.user)
//     const loading = useSelector(state => state.auth.loading)

//     const { handleLogin } = useAuth()

//     const navigate = useNavigate()

//     const submitForm = async (event) => {
//         event.preventDefault()

//         const payload = {
//             email,
//             password,
//         }

//         const sucess = await handleLogin(payload)
//         if (sucess) navigate("/")

//     }

//     if (!loading && user) {
//         return <Navigate to="/" replace />
//     }

//     return (
//         <section className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100 sm:px-6 lg:px-8">
//             <div className="mx-auto flex min-h-[85vh] w-full max-w-5xl items-center justify-center">
//                 <div className="w-full max-w-md rounded-2xl border border-[#31b8c6]/40 bg-zinc-900/70 p-8 shadow-2xl shadow-black/50 backdrop-blur">
//                     <h1 className="text-3xl font-bold text-[#31b8c6]">
//                         Welcome Back
//                     </h1>
//                     <p className="mt-2 text-sm text-zinc-300">
//                         Sign in with your email and password.
//                     </p>

//                     <form onSubmit={submitForm} className="mt-8 space-y-5">
//                         <div>
//                             <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">
//                                 Email
//                             </label>
//                             <input
//                                 id="email"
//                                 type="email"
//                                 value={email}
//                                 onChange={(event) => setEmail(event.target.value)}
//                                 placeholder="you@example.com"
//                                 required
//                                 className="w-full rounded-lg border border-zinc-700 bg-zinc-950/80 px-4 py-3 text-zinc-100 outline-none ring-0 transition focus:border-[#31b8c6] focus:shadow-[0_0_0_3px_rgba(49,184,198,0.25)]"
//                             />
//                         </div>

//                         <div>
//                             <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-200">
//                                 Password
//                             </label>
//                             <input
//                                 id="password"
//                                 type="password"
//                                 value={password}
//                                 onChange={(event) => setPassword(event.target.value)}
//                                 placeholder="Enter your password"
//                                 required
//                                 className="w-full rounded-lg border border-zinc-700 bg-zinc-950/80 px-4 py-3 text-zinc-100 outline-none ring-0 transition focus:border-[#31b8c6] focus:shadow-[0_0_0_3px_rgba(49,184,198,0.25)]"
//                             />
//                         </div>

//                         <button
//                             type="submit"
//                             className="w-full rounded-lg bg-[#31b8c6] px-4 py-3 font-semibold text-zinc-950 transition hover:bg-[#45c7d4] focus:outline-none focus:shadow-[0_0_0_3px_rgba(49,184,198,0.35)]"
//                         >
//                             Login
//                         </button>
//                     </form>
//                     <ContinueWithGoogle />
//                     <p className="mt-6 text-center text-sm text-zinc-300">
//                         Don&apos;t have an account?{' '}
//                         <Link to="/register" className="font-semibold text-[#31b8c6] transition hover:text-[#45c7d4]">
//                             Register
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Login