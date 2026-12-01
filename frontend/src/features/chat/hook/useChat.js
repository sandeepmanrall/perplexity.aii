import { sendMessage, getChats, getMessages, deleteChat } from "../service/chat.api";
import { setChats, removeChat, setCurrentChatId, setError, setLoading, createNewChat, addNewMessage, addMessages } from "../state/chat.slice";
import { useDispatch } from "react-redux";


export const useChat = () => {

    const dispatch = useDispatch()


    // async function handleSendMessage({ message, chatId }) {
    //     dispatch(setLoading(true))
    //     const data = await sendMessage({ message, chatId })
    //     const { chat, aiMessage } = data
    //     if (!chatId)
    //         dispatch(createNewChat({
    //             chatId: chat._id,
    //             title: chat.title,
    //         }))
    //     dispatch(addNewMessage({
    //         chatId: chatId || chat._id,
    //         content: message,
    //         role: "user",
    //     }))
    //     dispatch(addNewMessage({
    //         chatId: chatId || chat._id,
    //         content: aiMessage.content,
    //         role: aiMessage.role,
    //     }))
    //     dispatch(setCurrentChatId(chat._id || chatId))
    // }

    async function handleSendMessage({ message, chatId }) {
        // Agar chat pehle se hai, toh user ka message turant UI par dikha do
        if (chatId) {
            dispatch(addNewMessage({
                chatId: chatId,
                content: message,
                role: "user",
            }));
        }

        dispatch(setLoading(true));
        const data = await sendMessage({ message, chatId }); // API wait karegi
        const { chat, aiMessage } = data;

        // Agar naya chat tha, toh response aane ke baad hi create hoga
        if (!chatId) {
            dispatch(createNewChat({
                chatId: chat._id,
                title: chat.title,
            }));
            // Naye chat mein pehle user ka message daalo
            dispatch(addNewMessage({
                chatId: chat._id,
                content: message,
                role: "user",
            }));
        }

        // Fir AI ka message daalo
        dispatch(addNewMessage({
            chatId: chatId || chat._id,
            content: aiMessage.content,
            role: aiMessage.role,
        }));

        dispatch(setCurrentChatId(chat._id || chatId));
        dispatch(setLoading(false));
    }

    async function handleGetChats() {
        dispatch(setLoading(true))
        const data = await getChats()
        const { chats } = data
        dispatch(setChats(chats.reduce((acc, chat) => {
            acc[chat._id] = {
                id: chat._id,
                title: chat.title,
                messages: [],
                lastUpdated: chat.updatedAt,
            }
            return acc
        }, {})))
        dispatch(setLoading(false))
    }

    async function handleOpenChat(chatId, chats) {
        console.log(chats)
        console.log(chats[chatId]?.messages.length)

        if (chats[chatId]?.messages.length === 0) {
            const data = await getMessages(chatId)
            const { messages } = data

            const formattedMessages = messages.map(msg => ({
                content: msg.content,
                role: msg.role,
            }))

            dispatch(addMessages({
                chatId,
                messages: formattedMessages,
            }))
        }
        dispatch(setCurrentChatId(chatId))
    }

    // async function handleDeleteChat(chatId) {
    //     dispatch(setLoading(true))
    //     await deleteChat(chatId)
    //     dispatch(setChats(prev => {
    //         const newChats = { ...prev }
    //         delete newChats[chatId]
    //         return newChats
    //     }))
    //     dispatch(setCurrentChatId(null))
    //     dispatch(setLoading(false))
    // }


    async function handleDeleteChat(chatId) {
        dispatch(setLoading(true));
        await deleteChat(chatId); // API call
        dispatch(removeChat(chatId)); // Redux se sirf wahi chat delete hogi
        dispatch(setCurrentChatId(null));
        dispatch(setLoading(false));
    }
    return {
        handleSendMessage,
        handleGetChats,
        handleOpenChat,
        handleDeleteChat
    }

}