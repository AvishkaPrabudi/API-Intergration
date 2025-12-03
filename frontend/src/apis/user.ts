import api from '@/libs/axios'
import { UserFormData } from '@/schemas/userSchema'

export type User = UserFormData & { _id: string }

export async function fetchUsers(): Promise<User[]> {
	const base = import.meta.env.VITE_API_BASE_URL ?? ''

	// If no backend is configured, use local mock JSON for development.
	if (!base) {
		try {
			const res = await fetch('/mock/users.json')
			if (!res.ok) throw new Error('Failed to load mock users')
			const data = (await res.json()) as User[]
			return data
		} catch (err) {
			// eslint-disable-next-line no-console
			console.error('fetchUsers (mock) error', err)
			return []
		}
	}

	try {
		const res = await api.get<User[]>('/users')
		return res.data
	} catch (error) {
		// eslint-disable-next-line no-console
		console.error('fetchUsers error', error)
		return []
	}
}
