import { Checkout } from "@/components/Checkout";
import { ProductCard } from "@/components/ProductCard";
import { 
  AlertDialog, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/db/getProducts";
import { MessageCircle, X } from "lucide-react";
import Link from "next/link";
import InstagramIcon from "@/components/InstagramIcon";

export default async function Home() {
  const products = await getProducts();
  return (
    <main
      className="flex flex-col gap-4 place-items-center
      p-4 bg-red-800"
    >
      <InstagramIcon />

      <section
        className="text-center"
      >
        <div>
          <h1
            className="text-lg font-medium"
          >
            Veja seus números crescerem
          </h1>
          <div
            className="flex gap-2 justify-center"
          >
            <p>
              com
            </p>
            <p
              className="font-bold"
            >
              Segurança
            </p>
            <p>
              e
            </p>
            <p
              className="font-bold"
            >
              Praticidade<span className="font-normal">!</span>
            </p>
          </div>
        </div>
      </section>
      <section
        className="flex flex-col gap-2 items-center"
      >
        <AlertDialog>
          <AlertDialogTrigger
            className="p-2 rounded-full text-white
            text-sm font-bold bg-black h-10
            cursor-pointer"
          >
              Como funciona?
          </AlertDialogTrigger>
          <AlertDialogContent
            className="flex flex-col gap-2 p-10"
          >
            <AlertDialogHeader
              className="items-center justify-start flex flex-col
              gap-4"
            >
              <AlertDialogTitle
                className="border-4 text-start animate-pulse
                text-red-500 text-shadow-black-400
                text-shadow-lg border-black w-fit p-2
                bg-yellow-200 mt-3 text-lg"
              >
                SOMENTE PERFIS PÚBLICOS
              </AlertDialogTitle>
              <AlertDialogDescription
                className="flex flex-col border-2 p-2 font-medium
                border-black text-black justify-start"
              >
                <span>
                  1. Escolha um de nossos produtos.
                </span>
                <span>
                  2. Escolha sua quantidade.
                </span>
                <span>
                  3. Após efetuar a compra:
                </span>
                <span
                  className="text-center font-medium"
                >
                  <span>
                    Em até 10 minutos,
                  </span>
                  <span>
                    alcance seu futuro!
                  </span>
                </span>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                className="absolute top-2 right-2 cursor-pointer"
              >
                <X />
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Link
          href={process.env.WHATSAPP_URL!}
          target="_blank"
          rel="noopener noreferrer"
        >
        <Button
        size="lg"
          className="rounded-full font-bold
          justify-between cursor-pointer bg-black"
        >
          Whatsapp
          <MessageCircle />
        </Button>
        </Link>
      </section>
      <section
        className="items-center text-center
        flex flex-col gap-6"
      >
        {products.map((p) => (
          <ProductCard 
            key={p.id} 
            product={p}
          />
        ))}
      </section>
        <Checkout products={products} />
    </main>
  );
};