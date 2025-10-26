"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ShoppingCart } from "lucide-react"

const allProducts = [
  // Laptops - HP (20)
  { id: 1, name: "HP Pavilion 15", price: 599.99, category: "Laptops", image: "/hp-laptop.png" },
  { id: 2, name: "HP Envy 13", price: 899.99, category: "Laptops", image: "/hp-ultrabook.jpg" },
  { id: 3, name: "HP Spectre x360", price: 1299.99, category: "Laptops", image: "/hp-spectre-laptop.jpg" },
  { id: 4, name: "HP Pavilion Gaming 15", price: 1099.99, category: "Laptops", image: "/hp-gaming-laptop.jpg" },
  { id: 5, name: "HP ProBook 450", price: 749.99, category: "Laptops", image: "/hp-probook.jpg" },
  { id: 6, name: "HP Pavilion 17", price: 649.99, category: "Laptops", image: "/hp-17-inch-laptop.jpg" },
  { id: 7, name: "HP Envy x360", price: 1199.99, category: "Laptops", image: "/hp-envy-convertible.jpg" },
  { id: 8, name: "HP ZBook Fury", price: 1899.99, category: "Laptops", image: "/hp-zbook-workstation.jpg" },
  { id: 9, name: "HP Pavilion 14", price: 549.99, category: "Laptops", image: "/hp-14-inch-laptop.jpg" },
  { id: 10, name: "HP Omen 15", price: 1399.99, category: "Laptops", image: "/hp-omen-gaming.jpg" },
  { id: 11, name: "HP EliteBook 840", price: 1299.99, category: "Laptops", image: "/hp-elitebook.jpg" },
  { id: 12, name: "HP Pavilion x360", price: 799.99, category: "Laptops", image: "/hp-pavilion-convertible.jpg" },
  { id: 13, name: "HP Chromebook 14", price: 399.99, category: "Laptops", image: "/hp-chromebook.jpg" },
  { id: 14, name: "HP Envy 15", price: 999.99, category: "Laptops", image: "/hp-envy-15.jpg" },
  { id: 15, name: "HP Pavilion 13", price: 699.99, category: "Laptops", image: "/hp-pavilion-13.jpg" },
  { id: 16, name: "HP ProBook 640", price: 899.99, category: "Laptops", image: "/hp-probook-640.jpg" },
  { id: 17, name: "HP Omen 17", price: 1599.99, category: "Laptops", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 18,
    name: "HP Pavilion 15 Gaming",
    price: 1199.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 19,
    name: "HP EliteBook 450",
    price: 1099.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 20,
    name: "HP Spectre 13",
    price: 1399.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },

  // Laptops - Dell (20)
  {
    id: 21,
    name: "Dell Inspiron 15",
    price: 599.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 22, name: "Dell XPS 13", price: 1299.99, category: "Laptops", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 23,
    name: "Dell Latitude 5000",
    price: 899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 24,
    name: "Dell G15 Gaming",
    price: 1199.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 25,
    name: "Dell Vostro 15",
    price: 749.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 26,
    name: "Dell Inspiron 14",
    price: 549.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 27, name: "Dell XPS 15", price: 1599.99, category: "Laptops", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 28,
    name: "Dell Precision 5000",
    price: 1899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 29,
    name: "Dell Inspiron 17",
    price: 649.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 30,
    name: "Dell Alienware m15",
    price: 1699.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 31,
    name: "Dell Latitude 7000",
    price: 1299.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 32,
    name: "Dell Inspiron 13",
    price: 699.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 33,
    name: "Dell Chromebook 11",
    price: 399.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 34, name: "Dell G5 15", price: 1099.99, category: "Laptops", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 35,
    name: "Dell Vostro 14",
    price: 699.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 36,
    name: "Dell Latitude 3000",
    price: 799.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 37,
    name: "Dell Alienware x15",
    price: 1899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 38,
    name: "Dell Inspiron 15 Plus",
    price: 799.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 39,
    name: "Dell Precision 3000",
    price: 1199.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 40, name: "Dell XPS 17", price: 1799.99, category: "Laptops", image: "/placeholder.svg?height=200&width=200" },

  // Laptops - Lenovo (20)
  {
    id: 41,
    name: "Lenovo ThinkPad E15",
    price: 699.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 42,
    name: "Lenovo IdeaPad 5",
    price: 599.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 43,
    name: "Lenovo Yoga 9i",
    price: 1299.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 44,
    name: "Lenovo Legion 5",
    price: 1099.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 45,
    name: "Lenovo ThinkPad X1",
    price: 1399.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 46,
    name: "Lenovo IdeaPad 3",
    price: 449.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 47,
    name: "Lenovo Yoga 7i",
    price: 999.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 48,
    name: "Lenovo ThinkBook 14",
    price: 799.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 49,
    name: "Lenovo Legion 7",
    price: 1599.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 50,
    name: "Lenovo IdeaPad Pro",
    price: 1199.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 51,
    name: "Lenovo ThinkPad P1",
    price: 1899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 52,
    name: "Lenovo Yoga 5G",
    price: 1099.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 53,
    name: "Lenovo Chromebook 3",
    price: 349.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 54,
    name: "Lenovo IdeaPad Flex",
    price: 899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 55,
    name: "Lenovo ThinkPad E14",
    price: 649.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 56,
    name: "Lenovo Legion 5 Pro",
    price: 1399.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 57,
    name: "Lenovo Yoga C740",
    price: 1199.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 58,
    name: "Lenovo IdeaPad 7",
    price: 749.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 59,
    name: "Lenovo ThinkPad L15",
    price: 899.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 60,
    name: "Lenovo Yoga Book",
    price: 1299.99,
    category: "Laptops",
    image: "/placeholder.svg?height=200&width=200",
  },

  // Phones - iPhone (10)
  {
    id: 61,
    name: "iPhone 15 Pro Max",
    price: 1199.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 62, name: "iPhone 15 Pro", price: 999.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 63, name: "iPhone 15", price: 799.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 64, name: "iPhone 15 Plus", price: 899.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 65,
    name: "iPhone 14 Pro Max",
    price: 999.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 66, name: "iPhone 14 Pro", price: 899.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 67, name: "iPhone 14", price: 699.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 68, name: "iPhone 14 Plus", price: 799.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 69, name: "iPhone 13", price: 599.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },
  { id: 70, name: "iPhone SE", price: 429.99, category: "Phones", image: "/placeholder.svg?height=200&width=200" },

  // Phones - Samsung (10)
  {
    id: 71,
    name: "Samsung Galaxy S24 Ultra",
    price: 1299.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 72,
    name: "Samsung Galaxy S24+",
    price: 999.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 73,
    name: "Samsung Galaxy S24",
    price: 799.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 74,
    name: "Samsung Galaxy Z Fold 6",
    price: 1799.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 75,
    name: "Samsung Galaxy Z Flip 6",
    price: 999.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 76,
    name: "Samsung Galaxy A54",
    price: 449.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 77,
    name: "Samsung Galaxy A34",
    price: 349.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 78,
    name: "Samsung Galaxy S23",
    price: 699.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 79,
    name: "Samsung Galaxy Note 20",
    price: 599.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 80,
    name: "Samsung Galaxy M54",
    price: 399.99,
    category: "Phones",
    image: "/placeholder.svg?height=200&width=200",
  },

  // TVs (20)
  {
    id: 81,
    name: 'Samsung 55" 4K Smart TV',
    price: 599.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 82, name: 'LG 65" OLED TV', price: 1299.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 83,
    name: 'Sony 55" Bravia TV',
    price: 699.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 84, name: 'TCL 43" 4K TV', price: 349.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 85, name: 'Hisense 50" 4K TV', price: 449.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 86, name: 'Samsung 75" 4K TV', price: 899.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 87,
    name: 'LG 55" 4K Smart TV',
    price: 499.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 88, name: 'Sony 65" 4K TV', price: 899.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 89, name: 'Vizio 55" 4K TV', price: 399.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 90,
    name: 'Panasonic 50" 4K TV',
    price: 549.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 91, name: 'Samsung 43" 4K TV', price: 349.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 92, name: 'LG 77" OLED TV', price: 1799.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 93, name: 'Sony 85" 4K TV', price: 1299.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 94, name: 'TCL 65" 4K TV', price: 599.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 95, name: 'Hisense 65" 4K TV', price: 699.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 96,
    name: 'Samsung 32" Smart TV',
    price: 249.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },
  { id: 97, name: 'LG 43" 4K TV', price: 399.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 98, name: 'Sony 48" OLED TV', price: 999.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  { id: 99, name: 'Vizio 65" 4K TV', price: 699.99, category: "TVs", image: "/placeholder.svg?height=200&width=200" },
  {
    id: 100,
    name: 'Panasonic 65" 4K TV',
    price: 799.99,
    category: "TVs",
    image: "/placeholder.svg?height=200&width=200",
  },

  // Earbuds & Wristwatches (20)
  {
    id: 101,
    name: "Apple AirPods Pro",
    price: 249.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 102,
    name: "Apple AirPods Max",
    price: 549.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 103,
    name: "Sony WH-1000XM5",
    price: 399.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 104,
    name: "Bose QuietComfort",
    price: 379.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 105,
    name: "Samsung Galaxy Buds Pro",
    price: 229.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 106,
    name: "Apple Watch Series 9",
    price: 399.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 107,
    name: "Apple Watch Ultra",
    price: 799.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 108,
    name: "Samsung Galaxy Watch 6",
    price: 299.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 109,
    name: "Garmin Epix",
    price: 699.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 110,
    name: "Fitbit Sense 2",
    price: 299.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 111,
    name: "Beats Studio Pro",
    price: 399.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 112,
    name: "JBL Tune 770NC",
    price: 199.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 113,
    name: "Sennheiser Momentum 4",
    price: 399.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 114,
    name: "Xiaomi Mi Watch",
    price: 199.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 115,
    name: "Huawei Watch GT 4",
    price: 249.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 116,
    name: "Anker Soundcore Space",
    price: 149.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 117,
    name: "Skullcandy Crusher",
    price: 199.99,
    category: "Accessories",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 118,
    name: "OnePlus Watch 2",
    price: 249.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 119,
    name: "Realme Watch S",
    price: 179.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 120,
    name: "Noise ColorFit Pro",
    price: 129.99,
    category: "Smartwatches",
    image: "/placeholder.svg?height=200&width=200",
  },
]

const categories = ["All", "Phones", "Accessories", "Laptops", "Smartwatches", "TVs"]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [cart, setCart] = useState<number[]>([])

  const filteredProducts =
    selectedCategory === "All" ? allProducts : allProducts.filter((p) => p.category === selectedCategory)

  const addToCart = (productId: number) => {
    setCart([...cart, productId])
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Shop</h1>
          <p className="text-foreground/70">Browse our collection of premium gadgets and electronics</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:border-primary/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all neon-glow-hover group"
            >
              <div className="relative h-48 bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-primary font-semibold mb-1">{product.category}</p>
                <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">${product.price}</span>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="p-2 bg-primary/20 hover:bg-primary/30 rounded-lg transition-colors"
                  >
                    <ShoppingCart size={18} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-8 right-8 bg-card border border-primary/50 rounded-lg p-4 neon-glow">
            <p className="text-sm font-semibold">Items in cart: {cart.length}</p>
            <button className="mt-2 w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
              View Cart
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
