"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Page = () => {
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=4");
    const data = await response.json();
    setProducts(data?.products);
  };
  useEffect(() => {
    fetchData();
    console.log("ajiljin");
  }, []);
  console.log(products);
  return (
    <div>
      <div className="fixed font-bold text-2xl flex justify-center items-center border w-full h-17">
        E-Commerce
      </div>
      <div>
        <div className="flex flex-col justify-center items-center">
          <div className="font-bold  flex justify-center items-center text-4xl ml-25 mt-25">
            Featured Products
          </div>
          <div className="w-[600px] text-xl flex justify-center items-center">
            Check out our most popular items that customers love.
          </div>
        </div>
        <div className="flex gap-6 justify-center mt-10">
          {products.map((porduct) => {
            return (
              <div key={porduct.id} className="flex">
                <div>
                  <Card className="h-100 w-70 ">
                    <img
                      src={porduct.images[0]}
                      className="flex  w-55 h-55 ml-7"
                    />
                    <div className="ml-5">
                      <div className="font-semibold text-sm ">
                        {porduct.title}
                      </div>
                      <div className="text-xs">{porduct.tags[0]}</div>
                    </div>
                    <div className="flex flex-row ml-5 gap-26">
                      <div className="font-bold text-sm">${porduct.price}</div>
                      <Button
                        onClick={() => {
                          router.push(`${porduct.id}`);
                        }}
                        style={{
                          backgroundColor: "#B9BBB6",
                          padding: "10px 20px",
                        }}
                        className="h-6 w-19 text-center text-xs "
                      >
                        View details
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
        <Link href="products" className=" flex justify-center my-10">
          <Button>View All Products</Button>
        </Link>
      </div>
    </div>
  );
};
export default Page;
