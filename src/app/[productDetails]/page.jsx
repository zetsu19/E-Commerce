"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { ProductCard } from "../_components/ProductCard";

const Page = () => {
  const [product, setProduct] = useState([]);
  const params = useParams();
  const productData = params.productDetails;

  const fetchData = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/${productData}`
    );
    const data = await response.json();
    setProduct(data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <header className=" border font-bold text-2xl flex justify-center items-center w-full h-17 ">
        E-Commerce
      </header>
      <div>
        <div className="flex gap-2 mt-10 ml-45">
          <Link
            href="http://localhost:3000"
            className="text-muted-foreground hover:text-foreground"
          >
            Home
          </Link>
          <div>/</div>
          <Link
            href="http://localhost:3000/products"
            className="text-muted-foreground hover:text-foreground"
          >
            Products
          </Link>
          <div>/</div>
          <div className="text-muted-foreground hover:text-foreground">
            {product.title}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="mt-2 flex gap-12 ">
            <Card className=" h-180 w-180">
              <img className=" h-180 w-180" src={product.images} />
            </Card>
            <div>
              <div className="text-3xl font-bold">{product.title}</div>
              <div className="text-sm text-muted-foreground mt-2">
                Brand: {product.brand}
              </div>
              <div className="flex gap-3 mt-7">
                <div className="text-3xl font-bold">${product.price}</div>
                <div className=" text-sm text-green-800 bg-green-100 rounded-full w-23 flex justify-center items-center">
                  {product.discountPercentage}% OFF
                </div>
              </div>
              <div className="text-muted-foreground h-20 w-170 mt-7">
                {product.description}
              </div>
              <div className="text-sm font-medium">
                Availability:
                <span className="text-green-600 ml-1">
                  {product.availabilityStatus} ({product.stock} available)
                </span>
              </div>
              <div className=" mt-7">
                <Button className="w-80 h-10">Add to Cart</Button>
                <Button className="w-80 h-10 ml-3">Add to Wishlist</Button>
              </div>
              <div className="mt-10">
                <div>
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-sm text-muted-foreground">
                    Free standard shipping on orders over $50
                  </div>
                </div>
                <div className="mt-3">
                  <div className="font-medium">30-Day Returns</div>
                  <div className="text-sm text-muted-foreground">
                    Shop with confidence with our 30-day return policy
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-6 text-2xl font-bold ml-44 mt-10">
        Related Products
      </div>
      <div>
        <ProductCard />
      </div>
      <div className="flex border w-full h-15 items-center place-content-around mt-10">
        <div className="flex text-sm text-muted-foreground">
          © 2025 E-Commerce. All rights reserved.
        </div>
        <div>
          <Link href="d"></Link>
          <Link href="d"></Link>
          <Link href="d"></Link>
        </div>
      </div>
    </div>
  );
};
export default Page;
