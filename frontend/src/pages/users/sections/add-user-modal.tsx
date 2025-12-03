"use client"

import { Modal } from "@/components/ui/modal"
import { useUserStore } from "@/stores/useUserStore"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { userSchema } from "@/schemas/userSchema"
import { ZodError } from "zod"

export function AddUserModal() {
    const {
        isModalOpen,
        toggleModal,
        formData,
        setFormData,
        errors,
        setErrors,
        resetForm,
        addUser,
        editingUser,
        updateUser,
    } = useUserStore()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        try {
            // Validate form data with Zod
            const validatedData = userSchema.parse(formData)

            if (editingUser) {
                // Update existing user
                updateUser(editingUser.id, { ...validatedData, id: editingUser.id })
            } else {
                // Add new user
                const newUser = {
                    ...validatedData,
                    id: crypto.randomUUID(), // Generate unique ID
                }
                addUser(newUser)
            }

            // Close modal and reset form
            toggleModal(false)
            resetForm()
        } catch (error) {
            if (error instanceof ZodError) {
                // Convert Zod errors to our error format
                const formErrors: Record<string, string> = {}
                error.errors.forEach((err) => {
                    if (err.path[0]) {
                        formErrors[err.path[0].toString()] = err.message
                    }
                })
                setErrors(formErrors)
            }
        }
    }

    const handleClose = () => {
        toggleModal(false)
        resetForm()
    }

    return (
        <Modal
            isOpen={isModalOpen}
            onClose={handleClose}
            title={editingUser ? "Edit User" : "Add New User"}
        >
            <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="firstName" className="text-right">
                        First Name
                    </Label>
                    <div className="col-span-3">
                        <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ firstName: e.target.value })}
                            className={errors.firstName ? "border-red-500" : ""}
                        />
                        {errors.firstName && (
                            <p className="text-sm text-red-500 mt-1">{errors.firstName}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="lastName" className="text-right">
                        Last Name
                    </Label>
                    <div className="col-span-3">
                        <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ lastName: e.target.value })}
                            className={errors.lastName ? "border-red-500" : ""}
                        />
                        {errors.lastName && (
                            <p className="text-sm text-red-500 mt-1">{errors.lastName}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                        Email
                    </Label>
                    <div className="col-span-3">
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ email: e.target.value })}
                            className={errors.email ? "border-red-500" : ""}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="age" className="text-right">
                        Age
                    </Label>
                    <div className="col-span-3">
                        <Input
                            id="age"
                            type="number"
                            value={formData.age}
                            onChange={(e) => setFormData({ age: e.target.value })}
                            className={errors.age ? "border-red-500" : ""}
                        />
                        {errors.age && (
                            <p className="text-sm text-red-500 mt-1">{errors.age}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="gender" className="text-right">
                        Gender
                    </Label>
                    <div className="col-span-3">
                        <Select
                            value={formData.gender}
                            onValueChange={(value) => setFormData({ gender: value })}
                        >
                            <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
                                <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.gender && (
                            <p className="text-sm text-red-500 mt-1">{errors.gender}</p>
                        )}
                    </div>
                </div>

                <div className="flex justify-end gap-2 mt-4">
                    <Button type="button" variant="outline" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                        {editingUser ? "Update User" : "Add User"}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
