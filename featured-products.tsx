"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Pro Wireless Earbuds",
    price: "$199.99",
    category: "Accessories",
    image: "/premium-wireless-earbuds.jpg",
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: "$349.99",
    category: "Smartwatches",
    image: "/advanced-smartwatch.jpg",
  },
  {
    id: 3,
    name: "Gaming Laptop Pro",
    price: "$1,299.99",
    category: "Laptops",
    image: "/gaming-laptop.png",
  },
  {
    id: 4,
    name: "Flagship Smartphone",
    price: "$899.99",
    category: "Phones",
    image: "/modern-smartphone.png",
  },
  {
    id: 5,
    name: "4K Webcam Pro",
    price: "$249.99",
    category: "Cameras",
    image: "/4k-webcam.png",
  },
  {
    id: 6,
    name: "Mechanical Keyboard RGB",
    price: "$179.99",
    category: "Peripherals",
    image: "/mechanical-keyboard.png",
  },
  {
    id: 7,
    name: "Wireless Mouse Pro",
    price: "$79.99",
    category: "Peripherals",
    image: "/wireless-mouse.png",
  },
  {
    id: 8,
    name: "Portable SSD 2TB",
    price: "$199.99",
    category: "Storage",
    image: "/portable-ssd.jpg",
  },
  {
    id: 9,
    name: "USB-C Hub 7-in-1",
    price: "$89.99",
    category: "Accessories",
    image: "/usb-hub.png",
  },
  {
    id: 10,
    name: "Wireless Charger Pad",
    price: "$49.99",
    category: "Accessories",
    image: "/wireless-charger.png",
  },
  {
    id: 11,
    name: "Tablet Pro 12.9",
    price: "$799.99",
    category: "Tablets",
    image: "/modern-tablet.png",
  },
  {
    id: 12,
    name: "Drone 4K Camera",
    price: "$599.99",
    category: "Drones",
    image: "/drone-camera.png",
  },
  {
    id: 13,
    name: "Noise Cancelling Headphones",
    price: "$299.99",
    category: "Audio",
    image: "/noise-cancelling-headphones.png",
  },
  {
    id: 14,
    name: "Portable Projector",
    price: "$449.99",
    category: "Projectors",
    image: "/portable-projector.jpg",
  },
  {
    id: 15,
    name: "Smart Home Hub",
    price: "$129.99",
    category: "Smart Home",
    image: "/smart-home-hub.png",
  },
  {
    id: 16,
    name: "Graphics Tablet",
    price: "$399.99",
    category: "Design",
    image: "/graphics-tablet.png",
  },
  {
    id: 17,
    name: "Streaming Microphone",
    price: "$159.99",
    category: "Audio",
    image: "/streaming-microphone.jpg",
  },
  {
    id: 18,
    name: "Monitor 4K 32 inch",
    price: "$599.99",
    category: "Monitors",
    image: "/4k-monitor.jpg",
  },
  {
    id: 19,
    name: "Gaming Chair Pro",
    price: "$349.99",
    category: "Furniture",
    image: "/ergonomic-gaming-chair.png",
  },
  {
    id: 20,
    name: "Desk Lamp LED",
    price: "$89.99",
    category: "Lighting",
    image: "/led-desk-lamp.png",
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2 text-foreground">Featured Products</h2>
            <p className="text-foreground/70">Handpicked gadgets for tech enthusiasts</p>
          </div>
          <Link href="/shop" className="text-primary hover:text-primary/80 font-semibold transition-colors">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all shadow-card shadow-card-hover group"
            >
              <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-primary font-semibold mb-1">{product.category}</p>
                <h3 className="font-semibold mb-2 line-clamp-2 text-sm">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">{product.price}</span>
                  <button className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors">
                    <ShoppingCart size={16} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
