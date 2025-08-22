"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const ProductCard = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=4");
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="grid lg:grid-cols-4 gap-6 ml-43">
      {products.map((product) => (
        <Card key={product.id} className="w-90 h-130">
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="w-68 h-88 object-cover ml-6"
          />
          <div className="ml-4">
            <div className="font-semibold text-lg">{product.title}</div>
            <div className="text-sm text-gray-500">
              {product.tags?.[0] ?? "No tag"}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl ml-4">${product.price}</div>
            <Button
              style={{ backgroundColor: "#B9BBB6" }}
              className="text-xs mr-10  "
            >
              View details
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};
