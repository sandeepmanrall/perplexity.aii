import { useDispatch } from "react-redux";
import { register, login, getMe, logout } from "../service/auth.api";
import { setUser, setLoading, setError } from "../state/auth.slice";
import toast from "react-hot-toast"

export function useAuth() {


    const dispatch = useDispatch()


    async function handleLogout() {
        try {
            const data = await logout()
            dispatch(setUser(null))
            toast.success("User logged out sucessfully")
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Registration failed"
            toast.error(errorMsg);
        }

    }
    async function handleRegister({ email, username, password }) {
        try {
            dispatch(setLoading(true))
            const data = await register({ email, username, password })
            toast.success("Account created! Verify your email and log in")
            return true
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Registration failed"
            toast.error(errorMsg);
            return false
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({ email, password }) {
        try {
            dispatch(setLoading(true))
            const data = await login({ email, password })
            dispatch(setUser(data.user))
            toast.success("Sucessfully logged in")
            return true
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Login failed"
            toast.error(errorMsg)
            return false
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleGetMe() {
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "Failed to fetch user data"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    

    return {
        handleRegister,
        handleLogin,
        handleGetMe,
        handleLogout
    }

}