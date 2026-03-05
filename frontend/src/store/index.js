import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,

            setAuth: (user, token, refreshToken) =>
                set({
                    user,
                    token,
                    refreshToken,
                    isAuthenticated: true,
                }),

            updateUser: (userData) =>
                set((state) => ({
                    user: { ...state.user, ...userData },
                })),

            logout: () =>
                set({
                    user: null,
                    token: null,
                    refreshToken: null,
                    isAuthenticated: false,
                }),

            getToken: () => get().token,
        }),
        {
            name: 'auth-storage',
        }
    )
)

export const usePanchangamStore = create((set) => ({
    todayPanchangam: null,
    loading: false,
    error: null,

    setTodayPanchangam: (data) => set({ todayPanchangam: data }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}))

export const useChatStore = create((set, get) => ({
    conversations: {},
    activeConversationId: null,
    messages: [],

    setActiveConversation: (conversationId) =>
        set({ activeConversationId: conversationId }),

    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message],
        })),

    setMessages: (messages) => set({ messages }),

    clearMessages: () => set({ messages: [] }),
}))
