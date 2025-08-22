"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const ePage = () => {
  const [products, setProducts] = useState([]);
  const [totalProduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  const [Inputvalue, setInputvalue] = useState("");
  const router = useRouter();
  const input = (e) => {
    setInputvalue(e.target.value);
    setPage(1);
  };

  console.log(Inputvalue);
  const totalPages = Math.ceil(totalProduct / 12);
  const my_array = Array.from({ length: totalPages }, (_, i) => i + 1);

  const PAGE_LIMIT = 12;
  const fetchData = async () => {
    const skip = (page - 1) * PAGE_LIMIT;
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${Inputvalue}&limit=${PAGE_LIMIT}&skip=${skip}`
    );
    const data = await response.json();
    setProducts(data.products);
    setTotalProduct(data.total);
  };
  useEffect(() => {
    fetchData();
  }, [page, Inputvalue]);
  return (
    <div>
      <div className="fixed font-bold text-2xl flex justify-center items-center border w-full h-17">
        E-Commerce
      </div>
      <input
        value={Inputvalue}
        onChange={input}
        placeholder="Search products..."
        className="border rounded-md h-8 w-100 ml-17   mt-30"
        type="search"
      />
      <div className="grid grid-cols-1 gap-6 ml-17 lg:grid-cols-4  justify-center">
        {products.map((product) => (
          <Card key={product.id} className="h-100 w-70 mt-15">
            <img src={product.images[0]} className="w-55 h-55 ml-7" />
            <div className="ml-5">
              <div className="font-semibold text-sm">{product.title}</div>
              <div className="text-xs">{product.tags?.[0]}</div>
            </div>
            <div className="flex ml-5 gap-27">
              <div className="font-bold text-sm">${product.price}</div>
              <Button
                className="h-6 w-19 text-xs bg-gray-300"
                onClick={() => {
                  router.push(`${product.id}`);
                }}
              >
                View details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-2 mt-20 ml-16 justify-center">
        {my_array.map((param) => (
          <Button key={param} onClick={() => setPage(param)}>
            {param}
          </Button>
        ))}
      </div>

      <div className="flex justify-center mt-5">{totalProduct} products</div>
    </div>
  );
};

export default ePage;
