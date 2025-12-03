"use client"



export default function Dashboard() {
    return (
        <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-green-500">
            <h1 className="text-3xl font-bold text-green-800 mb-4">Welcome to the Admin Dashboard</h1>
            <p className="text-gray-600 text-lg">
                Select a category from the sidebar to view data.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-green-50 rounded-lg border border-green-100">
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Users</h3>
                    <p className="text-gray-600">Manage user accounts and profiles.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-lg border border-green-100">
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Products</h3>
                    <p className="text-gray-600">View and manage product inventory.</p>
                </div>
            </div>
        </div>
    )
}
