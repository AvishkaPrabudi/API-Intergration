import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Eye } from "lucide-react"
import { useProductStore } from "@/stores/useProductStore"

export type Product = {
    id: number
    title: string
    category: string
    brand: string
    price: number
    rating: number
    images: string[]
}

export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: "id",
        header: "ID",
    },
    {
        accessorKey: "images",
        header: "Image",
        cell: ({ row }) => {
            const image = row.original.images[0]
            return (
                <div className="flex items-center justify-center">
                    <img
                        src={image}
                        alt={row.getValue("title")}
                        className="h-10 w-10 rounded-full object-cover border"
                    />
                </div>
            )
        },
    },
    {
        accessorKey: "title",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Title
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    },
    {
        accessorKey: "category",
        header: "Category",
    },
    {
        accessorKey: "brand",
        header: "Brand",
    },
    {
        accessorKey: "price",
        header: "Price",
    },
    {
        accessorKey: "rating",
        header: "Rating",
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
            const product = row.original
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const { setViewingProduct, toggleViewModal } = useProductStore()

            return (
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                        setViewingProduct(product)
                        toggleViewModal(true)
                    }}
                >
                    <Eye className="h-4 w-4" />
                </Button>
            )
        },
    },
]