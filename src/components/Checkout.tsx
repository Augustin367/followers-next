"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { ProductType } from "@/lib/types/ProductType";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  Dialog, 
  DialogClose, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "./ui/dialog";
import { PaymentButton } from "./PaymentButton";

export function Checkout({ products }: { products: ProductType[] }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedQuantity, setSelectedQuantity] = useState<string | null>(null);
  const [profile, setProfile] = useState("");
  const [open, setOpen] = useState(false);
  const currentProduct = products.find((p) => p.id === selectedProduct);
  const selectedIndex =
    currentProduct?.quantity.value.findIndex(q => String(q) === selectedQuantity) ?? -1;
  const selectedPrice = selectedIndex >= 0 ? currentProduct?.price.value[selectedIndex] : null;
  const reset = () => {
    setStep(1);
    setSelectedProduct(null);
    setSelectedQuantity(null);
    setProfile("");
  };
  const PROFIT_PERCENTAGE = 0.7;
  function calculatePrice(originalPrice: number) {
    return Number((originalPrice * (1 + PROFIT_PERCENTAGE)).toFixed(2));
  }
  return (
    <Dialog 
      open={open} 
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
      }}
    >
      <DialogTrigger
        onClick={() => {
          reset();
        }}
        className="bg-black/95 text-white p-2 rounded-md 
        hover:bg-black/85 font-bold cursor-pointer"
      >
        Comprar
      </DialogTrigger>
      {step === 1 && (
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false} 
          className="flex flex-col gap-4 w-fit p-10"
        >
          <DialogHeader
            className="flex flex-col gap-2 text-start"
          >
            <DialogTitle
              className="w-50 font-bold"
            >
              Escolha seu produto:
            </DialogTitle>
            <DialogDescription
              className="text-black font-medium"
            >
              Produtos:
            </DialogDescription>
            <RadioGroup
              value={selectedProduct ?? ""}
              onValueChange={(v) => setSelectedProduct(v)}
            >
              {products.map((p) => (
                <Label
                  key={p.id}
                >
                <RadioGroupItem
                  value={p.id}
                  id={p.id}
                  className="cursor-pointer hover:bg-black/20"
                />
                  <span
                    className="flex gap-2"
                  >
                    <span>
                      {p.title}
                    </span>
                    <span>
                      -
                    </span>
                    <span>
                      {p.subtitle}
                    </span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </DialogHeader>
          <DialogFooter>
            <DialogClose 
              asChild
              className="absolute top-2 right-2 cursor-pointer"
            >
              <Button>
                <X />
              </Button>
            </DialogClose>
            <Button
              onClick={() => {
                setStep(2)
                setOpen(true)
              }}
              className="cursor-pointer"
            >
              Continue
            </Button>
          </DialogFooter> 
        </DialogContent>
      )}
      {step === 2 && currentProduct &&(
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false}
          className="p-10 w-fit flex flex-col gap-4"
        >
          <DialogHeader
            className="text-start"
          >
            <DialogTitle>
              Escolha a quantidade:
            </DialogTitle>
            <DialogDescription
              className="text-start"
            >
              <span
                className="flex gap-2"
              >
                <span
                  className="text-black font-bold"
                >
                  Produto:
                </span>
                <span
                  className="flex gap-2 font-bold"
                >
                  <span>
                    {currentProduct.title}
                  </span>
                  <span>
                    -
                  </span>
                  <span>
                    {currentProduct.subtitle}
                  </span>
                </span>
              </span>
              <span
                className="flex gap-2"
              >
                <span
                  className="text-black font-bold"
                >
                  Quantidades:
                </span>
              </span>
            </DialogDescription>
            <RadioGroup
              value={selectedQuantity ?? ""}
              onValueChange={(v) => setSelectedQuantity(v)}
              className="justify-center flex flex-wrap"
            >
              {currentProduct.quantity.value.map((q) => (
                <Label
                  key={q}
                >
                  <RadioGroupItem 
                    value={String(q)}
                    className="cursor-pointer hover:bg-black/20"
                  />
                  <p>
                    {q} {currentProduct.quantity.type}
                  </p>
                </Label>
              ))}
            </RadioGroup>
          </DialogHeader>
          <DialogFooter
            className="items-center"
          >
            <Button
              onClick={() => {
                setStep(1)
              }}
              className="absolute top-2 right-2 
              border shadow-sm cursor-pointer"
            >
              Voltar
            </Button>
            <Button
              onClick={() => {
                setStep(3)
                setOpen(true)
              }}
              className="cursor-pointer w-fit"
            >
              Confirmar pedido
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
      {step === 3 && currentProduct && (
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false}
          className="p-10 flex flex-col gap-4 w-fit"
        >
          <DialogHeader
          className="flex flex-col gap-4 text-start w-full p-2"
          >
            <DialogTitle
              className="w-50"
            >
              Perfil a ser engajado:
            </DialogTitle>
            <DialogDescription
              className="flex flex-col gap-2"
            >
              <Label
                className="text-black font-bold"
              >
                Insira o @ abaixo
              </Label>
              <Input
                placeholder="@"
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                className="text-black font-medium"
              />
            </DialogDescription>
          </DialogHeader>
          <DialogFooter
            className="items-center"
          >
            <Button
              onClick={() => {
                setStep(2)
              }}
              className="absolute top-2 right-2 cursor-pointer"
            >
              Voltar
            </Button>
            <Button
              onClick={() => {
                setStep(4)
                setOpen(true)
              }}
              className="cursor-pointer w-fit"
            >
              Cofirmar pedido
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
      {step === 4 && currentProduct && (
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false}
          className="flex flex-col gap-4 items-center w-fit"
        >
          <DialogHeader
            className="flex flex-col gap-4 text-start"
          >
            <DialogTitle>
              Pedido:
            </DialogTitle>
            <DialogDescription
              className="flex flex-col gap-2 items-center"
            >
              <span
                className="flex flex-col gap-2 text-black font-bold"
              >
                <span
                  className="flex gap-2"
                >
                  <span>
                    Produto:
                  </span>
                  <span
                    className="flex gap-1 font-medium"
                  >
                    <span>
                      {currentProduct.title}
                    </span>
                    <span>
                      -
                    </span>
                    <span>
                      {currentProduct.subtitle}
                    </span>
                  </span>
                </span>
                <span
                  className="flex gap-2"
                >
                  <span>
                    Quantidade:
                  </span>
                  <span
                    className="flex gap-1 font-medium"
                  >
                    <span>
                      {selectedQuantity}
                    </span>
                    <span>
                      {currentProduct.quantity.type}
                    </span>
                  </span>
                </span>
                <span
                  className="flex gap-2"
                >
                  <span>
                    Preço:
                  </span>
                  <span
                    className="flex gap-1 font-medium"
                  >
                    <span>
                      {currentProduct.price.type}
                    </span>
                    <span>
                      {selectedPrice !== null
                        ? calculatePrice(Number(selectedPrice))
                        : "-"
                      }
                    </span>
                  </span>
                </span>
                <span
                  className="flex gap-2"
                >
                  <span>
                    Perfil:
                  </span>
                  <span
                    className="flex gap-2 font-medium"
                  >
                    <span>
                      {profile}
                    </span>
                  </span>
                </span>
              </span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => {
                setStep(3)
              }}
              className="absolute top-2 right-2 bg-white
              border text-black cursor-pointer shadow-sm
              hover:bg-black/5"
            >
              Voltar
            </Button>
            <PaymentButton
              amount={
                selectedPrice !== null
                ? calculatePrice(Number(selectedPrice))
                : 0
              }
            />
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
};