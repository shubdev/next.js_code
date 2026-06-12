import Image from "next/image";

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

const ProductCard = ({ product }) => {
    return (
        <Card className="group overflow-hidden border border-zinc-800 bg-zinc-950 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500">
            {/* Product Image */}
            <CardHeader className="flex items-center justify-center bg-white p-6">
                <div className="relative h-52 w-full">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
            </CardHeader>

            {/* Product Content */}
            <CardContent className="space-y-4 p-5">
                <CardTitle className="line-clamp-1 text-lg text-white">
                    {product.title}
                </CardTitle>

                <p className="line-clamp-3 text-sm text-zinc-400">
                    {product.description}
                </p>

                {/* Price & Category */}
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500">
                        ${product.price}
                    </span>

                    <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                        {product.category}
                    </span>
                </div>
            </CardContent>

            {/* Footer Buttons */}
            <CardFooter className="flex gap-3 p-5 pt-0">
                <Button className="flex-1 bg-orange-500 text-white hover:bg-orange-600">
                    Buy Now
                </Button>

                <Button
                    variant="outline"
                    className="border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
                >
                    Details
                </Button>
            </CardFooter>
        </Card>
    );
};

export default ProductCard;