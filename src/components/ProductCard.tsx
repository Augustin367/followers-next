"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ProductType } from "@/lib/types/ProductType";

export function ProductCard({ product }: { product: ProductType }) {
  const [open, setOpen] = useState(false);
  const PROFIT_PERCENTAGE = 0.7;

  const maxItems = 4;

  const quantities = open
    ? product.quantity.value
    : product.quantity.value.slice(0, maxItems);

  const prices = open
    ? product.price.value
    : product.price.value.slice(0, maxItems);

  function calculatePrice(originalPrice: number) {
    return Number((originalPrice * (1 + PROFIT_PERCENTAGE)).toFixed(2));
  }  

  return (
    <Card 
        className="border-2 border-black shadow-md shadow-black/80 
        items-center w-full"
    >
        <CardHeader 
            className="flex flex-col items-center border-b-2 
            border-black"
        >
            <CardTitle 
                className="text-2xl font-bold"
            >
                {product.title}
            </CardTitle>

            <CardDescription 
                className="text-2xl mb-4 text-black/70 font-bold"
            >
                {product.subtitle}
            </CardDescription>
        </CardHeader>

        <CardContent 
            className="flex gap-10 font-medium"
        >
            <ul>
                {quantities.map((q, i) => (
                <li 
                    key={i}
                >
                    {q} {product.quantity.type}
                </li>
                ))}
            </ul>

            <ul>
                {prices.map((p, i) => (
                <li 
                    key={i}
                    className="text-green-400"
                >
                    {product.price.type} {calculatePrice(p)}
                </li>
                ))}
            </ul>
        </CardContent>
        <CardFooter>
            <Button 
                onClick={() => setOpen(!open)} 
                className="cursor-pointer font-bold"
            >
                {open ? "Ver menos" : "Ver todos"}
            </Button>
        </CardFooter>
    </Card>
  );
};