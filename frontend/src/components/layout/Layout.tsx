"use client"

import { Link, Outlet, useLocation } from "react-router"

export default function Layout() {
    const location = useLocation()

    const isActive = (path: string) => {
        return location.pathname === path ? "bg-green-700" : "hover:bg-green-600"
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-green-800 text-white shadow-lg">
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Admin Panel</h1>
                </div>
                <nav className="mt-6">
                    <Link
                        to="/"
                        className={`block px-6 py-3 transition-colors ${isActive("/")}`}
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/users"
                        className={`block px-6 py-3 transition-colors ${isActive("/users")}`}
                    >
                        Users
                    </Link>
                    <Link
                        to="/products"
                        className={`block px-6 py-3 transition-colors ${isActive("/products")}`}
                    >
                        Products
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8">
                <Outlet />
            </main>
        </div>
    )
}
