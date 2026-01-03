"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import { Star, ShoppingCart, Heart, Shield, Truck, RefreshCw, StarHalf } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { products } from "@/data/products"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useCart()

  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={`${product.name} ${i}`}
                      fill
                      className="object-cover opacity-60 hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-4">
                <Badge variant="outline" className="mb-4 uppercase tracking-wider">
                  {product.category}
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <StarHalf className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-2 font-semibold">{product.rating}</span>
                  </div>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="text-sm text-muted-foreground">128 Reviews</span>
                </div>
              </div>

              <p className="mb-8 text-3xl font-bold">${product.price.toFixed(2)}</p>

              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

              <div className="mt-auto space-y-4">
                <div className="flex gap-4">
                  <Button size="lg" className="flex-1 gap-2 h-14 text-lg font-bold" onClick={() => addToCart(product)}>
                    <ShoppingCart className="h-5 w-5" /> Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" className="h-14 w-14 rounded-xl bg-transparent">
                    <Heart className="h-6 w-6" />
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-4 py-8 border-t border-b">
                  <div className="flex flex-col items-center text-center">
                    <Truck className="h-6 w-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Free Delivery</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <RefreshCw className="h-6 w-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Easy Returns</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Shield className="h-6 w-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Secure Payment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <Tabs defaultValue="details">
              <TabsList className="mb-8 h-12 w-full justify-start gap-8 bg-transparent p-0">
                <TabsTrigger
                  value="details"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none h-full rounded-none px-0 text-lg font-semibold"
                >
                  Product Details
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none h-full rounded-none px-0 text-lg font-semibold"
                >
                  Reviews ({product.reviews.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="max-w-3xl space-y-4 text-muted-foreground">
                <p>
                  Elevate your daily routine with the {product.name}. Designed with both form and function in mind, this
                  product represents the pinnacle of our design philosophy.
                </p>
                <ul className="list-inside list-disc space-y-2">
                  <li>Premium materials sourced from sustainable suppliers</li>
                  <li>Meticulously crafted for long-lasting durability</li>
                  <li>Intelligent design features that adapt to your needs</li>
                  <li>1-year comprehensive manufacturer warranty</li>
                </ul>
              </TabsContent>
              <TabsContent value="reviews">
                <div className="grid gap-8">
                  {product.reviews.length > 0 ? (
                    product.reviews.map((review) => (
                      <div key={review.id} className="rounded-xl bg-muted/30 p-6">
                        <div className="mb-2 flex items-center justify-between">
                          <h4 className="font-bold">{review.user}</h4>
                          <div className="flex items-center gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
