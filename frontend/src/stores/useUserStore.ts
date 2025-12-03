import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User } from '@/apis/user'

interface UserState {
    users: User[]
    isModalOpen: boolean
    editingUser: User | null
    formData: {
        firstName: string
        lastName: string
        email: string
        age: string | number
        gender: string
    }
    errors: Record<string, string>
    setUsers: (users: User[]) => void
    addUser: (user: User) => void
    updateUser: (id: string, user: User) => void
    deleteUser: (id: string) => void
    setEditingUser: (user: User | null) => void
    toggleModal: (isOpen: boolean) => void
    setFormData: (data: Partial<UserState['formData']>) => void
    setErrors: (errors: Record<string, string>) => void
    resetForm: () => void
}

const INITIAL_DATA: User[] = []

const INITIAL_FORM_DATA = {
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "male"
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            users: INITIAL_DATA,
            isModalOpen: false,
            editingUser: null,
            formData: INITIAL_FORM_DATA,
            errors: {},
            setUsers: (users) => set({ users }),
            addUser: (user) => set((state) => ({ users: [...state.users, user] })),
            updateUser: (id, updatedUser) => set((state) => ({
                users: state.users.map((user) => user.id === id ? updatedUser : user)
            })),
            deleteUser: (id) => set((state) => ({
                users: state.users.filter((user) => user.id !== id)
            })),
            setEditingUser: (user) => set({ editingUser: user }),
            toggleModal: (isOpen) => set({ isModalOpen: isOpen, errors: {} }),
            setFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
            setErrors: (errors) => set({ errors }),
            resetForm: () => set({ formData: INITIAL_FORM_DATA, errors: {}, editingUser: null }),
        }),
        {
            name: 'user-storage', // unique name for localStorage key
            partialize: (state) => ({ users: state.users }), // only persist users array
        }
    )
)
