import { BrowserRouter, Routes, Route } from "react-router"
import Layout from "@/components/layout/Layout"
import Dashboard from "@/components/app/dashboard/page"
import { UsersTable } from "@/pages/users/page"
import { ProductsTable } from "@/pages/products/page"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersTable />} />
          <Route path="products" element={<ProductsTable />} />
        </Route>
      </Routes>
 
    </BrowserRouter>
    //test 1
  )
}

export default App
