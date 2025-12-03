"use client"
import { useEffect } from "react"
import { columns } from "./columns"
import { DataTable } from "@/components/customUi/data-table"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useUserStore } from "@/stores/useUserStore"
import { AddUserModal } from "./sections/add-user-modal"

export function UsersTable() {
    const { users, toggleModal, fetchUsers, loading } = useUserStore()

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <div className="container mx-auto py-10">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Users</CardTitle>
                            <CardDescription>
                                Manage user accounts and view details.
                            </CardDescription>
                        </div>
                        <Button
                            onClick={() => toggleModal(true)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add User
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-10">Loading users...</div>
                    ) : (
                        <DataTable
                            columns={columns}
                            data={users}
                            filterKey="email"
                            filterLabel="Filter Email"
                        />
                    )}
                </CardContent>
            </Card>
            <AddUserModal />
        </div>
    )
}