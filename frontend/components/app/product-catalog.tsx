'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Tag, Package } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  color?: string;
  sizes?: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'mug-001',
    name: 'Stoneware Coffee Mug',
    description: 'Classic white ceramic mug, perfect for your morning coffee',
    price: 800,
    currency: 'INR',
    category: 'mug',
    color: 'white',
  },
  {
    id: 'mug-002',
    name: 'Blue Ceramic Mug',
    description: 'Beautiful blue glazed ceramic mug with ergonomic handle',
    price: 950,
    currency: 'INR',
    category: 'mug',
    color: 'blue',
  },
  {
    id: 'mug-003',
    name: 'Black Travel Mug',
    description: 'Insulated stainless steel travel mug, keeps drinks hot for hours',
    price: 1200,
    currency: 'INR',
    category: 'mug',
    color: 'black',
  },
  {
    id: 'tshirt-001',
    name: 'Classic White T-Shirt',
    description: '100% cotton white t-shirt, comfortable and breathable',
    price: 699,
    currency: 'INR',
    category: 't-shirt',
    color: 'white',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'tshirt-002',
    name: 'Black Graphic T-Shirt',
    description: 'Stylish black t-shirt with modern graphic design',
    price: 899,
    currency: 'INR',
    category: 't-shirt',
    color: 'black',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'tshirt-003',
    name: 'Navy Blue T-Shirt',
    description: 'Premium navy blue t-shirt, soft and durable',
    price: 799,
    currency: 'INR',
    category: 't-shirt',
    color: 'navy',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'hoodie-001',
    name: 'Black Pullover Hoodie',
    description: 'Cozy black hoodie with front pocket, perfect for cool weather',
    price: 1899,
    currency: 'INR',
    category: 'hoodie',
    color: 'black',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'hoodie-002',
    name: 'Gray Zip-Up Hoodie',
    description: 'Comfortable gray hoodie with full-length zipper',
    price: 2099,
    currency: 'INR',
    category: 'hoodie',
    color: 'gray',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'hoodie-003',
    name: 'Navy Blue Hoodie',
    description: 'Premium navy blue hoodie with soft fleece lining',
    price: 1999,
    currency: 'INR',
    category: 'hoodie',
    color: 'navy',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'mug':
      return '☕';
    case 't-shirt':
      return '👕';
    case 'hoodie':
      return '🧥';
    default:
      return '📦';
  }
};

const getColorClass = (color?: string) => {
  switch (color?.toLowerCase()) {
    case 'white':
      return 'bg-gray-100 border-gray-300';
    case 'black':
      return 'bg-gray-900 border-gray-700';
    case 'blue':
      return 'bg-blue-500 border-blue-600';
    case 'navy':
      return 'bg-blue-900 border-blue-800';
    case 'gray':
      return 'bg-gray-500 border-gray-600';
    default:
      return 'bg-gray-300 border-gray-400';
  }
};

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

  const categories = ['all', 'mug', 't-shirt', 'hoodie'];
  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full h-full overflow-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Voice Shopping Store
          </h2>
          <p className="text-muted-foreground mt-1">
            Browse products or ask me to help you find what you need!
          </p>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <ShoppingBag className="w-5 h-5" />
          <span className="text-sm">{PRODUCTS.length} Products</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            {category === 'all' ? '🛍️ All' : `${getCategoryIcon(category)} ${category.charAt(0).toUpperCase() + category.slice(1)}`}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative bg-card border border-border rounded-xl p-5 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
          >
            {/* Category Badge */}
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
              <Tag className="w-3 h-3" />
              {product.category}
            </div>

            {/* Product Icon */}
            <div className="text-6xl mb-4 flex items-center justify-center h-24">
              {getCategoryIcon(product.category)}
            </div>

            {/* Product Info */}
            <h3 className="font-bold text-lg mb-2 line-clamp-1">{product.name}</h3>
            <p className="text-muted-foreground text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
              {product.description}
            </p>

            {/* Color & Sizes */}
            <div className="flex items-center gap-3 mb-4">
              {product.color && (
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${getColorClass(product.color)}`}
                  />
                  <span className="text-xs text-muted-foreground capitalize">
                    {product.color}
                  </span>
                </div>
              )}
              {product.sizes && (
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {product.sizes.join(', ')}
                  </span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ₹{product.price}
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  {product.currency}
                </span>
              </div>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg hover:scale-105 transition-all">
                Ask to Buy
              </button>
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No products found in this category</p>
        </div>
      )}
    </div>
  );
}
