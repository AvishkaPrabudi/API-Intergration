import { create } from 'zustand'
import { User } from '@/apis/user'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api'

interface UserState {
    users: User[]
    isModalOpen: boolean
    editingUser: User | null
    loading: boolean
    formData: {
        firstName: string
        lastName: string
        email: string
        age: string | number
        gender: string
    }
    errors: Record<string, string>
    setUsers: (users: User[]) => void
    addUser: (user: Omit<User, '_id'>) => Promise<void>
    updateUser: (id: string, user: Omit<User, '_id'>) => Promise<void>
    deleteUser: (id: string) => Promise<void>
    fetchUsers: () => Promise<void>
    setEditingUser: (user: User | null) => void
    toggleModal: (isOpen: boolean) => void
    setFormData: (data: Partial<UserState['formData']>) => void
    setErrors: (errors: Record<string, string>) => void
    resetForm: () => void
}

const INITIAL_FORM_DATA = {
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "male"
}

export const useUserStore = create<UserState>((set, get) => ({
    users: [],
    isModalOpen: false,
    editingUser: null,
    loading: false,
    formData: INITIAL_FORM_DATA,
    errors: {},

    setUsers: (users) => set({ users }),

    fetchUsers: async () => {
        set({ loading: true })
        try {
            const response = await fetch(`${API_BASE_URL}/users`)
            const result = await response.json()
            if (result.success) {
                set({ users: result.data, loading: false })
            }
        } catch (error) {
            console.error('Error fetching users:', error)
            set({ loading: false })
        }
    },

    addUser: async (userData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    age: userData.age,
                    gender: userData.gender,
                }),
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || 'Failed to add user')
            }

            if (result.success) {
                set((state) => ({ users: [...state.users, result.data] }))
            }
        } catch (error: any) {
            throw new Error(error.message || 'Failed to add user')
        }
    },

    updateUser: async (id, userData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    age: userData.age,
                    gender: userData.gender,
                }),
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || 'Failed to update user')
            }

            if (result.success) {
                set((state) => ({
                    users: state.users.map((user) =>
                        user._id === id ? result.data : user
                    ),
                }))
            }
        } catch (error: any) {
            throw new Error(error.message || 'Failed to update user')
        }
    },

    deleteUser: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/${id}`, {
                method: 'DELETE',
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || 'Failed to delete user')
            }

            if (result.success) {
                set((state) => ({
                    users: state.users.filter((user) => user._id !== id),
                }))
            }
        } catch (error: any) {
            throw new Error(error.message || 'Failed to delete user')
        }
    },

    setEditingUser: (user) => set({ editingUser: user }),
    toggleModal: (isOpen) => set({ isModalOpen: isOpen, errors: {} }),
    setFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
    setErrors: (errors) => set({ errors }),
    resetForm: () => set({ formData: INITIAL_FORM_DATA, errors: {}, editingUser: null }),
}))
