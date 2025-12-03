import { useEffect, useState } from "react"
import { fetchProducts } from "@/apis/product"
import { Product, columns } from "./columns"
import { DataTable } from "@/components/customUi/data-table"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ViewProductModal } from "./sections/view-product-modal"

export function ProductsTable() {
    const [data, setData] = useState<Product[]>([])

    useEffect(() => {
        async function loadData() {
            const products = await fetchProducts()
            setData(products)
        }
        loadData()
    }, [])


    return (
        <div className="container mx-auto py-10">
            <Card>
                <CardHeader>
                    <CardTitle>Products</CardTitle>
                    <CardDescription>
                        Manage your products inventory and view details.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable
                        columns={columns}
                        data={data}
                        filterKey="title"
                        filterLabel="Filter Title"
                    />
                </CardContent>
            </Card>
            <ViewProductModal />
        </div>
    )
}