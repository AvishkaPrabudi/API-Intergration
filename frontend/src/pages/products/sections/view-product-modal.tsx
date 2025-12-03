import { Modal } from "@/components/ui/modal"
import { useProductStore } from "@/stores/useProductStore"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function ViewProductModal() {
    const { viewingProduct, isViewModalOpen, toggleViewModal } = useProductStore()

    if (!viewingProduct) return null

    return (
        <Modal
            isOpen={isViewModalOpen}
            onClose={() => toggleViewModal(false)}
            title="Product Details"
        >
            <div className="grid gap-4 py-4">
                <div className="flex justify-center mb-4">
                    <img
                        src={viewingProduct.images[0]}
                        alt={viewingProduct.title}
                        className="h-32 w-32 rounded-lg object-cover border"
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">
                        Title
                    </Label>
                    <Input
                        id="title"
                        value={viewingProduct.title}
                        className="col-span-3"
                        readOnly
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="brand" className="text-right">
                        Brand
                    </Label>
                    <Input
                        id="brand"
                        value={viewingProduct.brand}
                        className="col-span-3"
                        readOnly
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">
                        Category
                    </Label>
                    <Input
                        id="category"
                        value={viewingProduct.category}
                        className="col-span-3"
                        readOnly
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="price" className="text-right">
                        Price
                    </Label>
                    <Input
                        id="price"
                        value={`$${viewingProduct.price}`}
                        className="col-span-3"
                        readOnly
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="rating" className="text-right">
                        Rating
                    </Label>
                    <Input
                        id="rating"
                        value={viewingProduct.rating.toString()}
                        className="col-span-3"
                        readOnly
                    />
                </div>
            </div>
        </Modal>
    )
}
