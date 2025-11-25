import { createPayment } from "@/lib/payments/abacate";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { product } = await req.json();

        if (!product) {
            return NextResponse.json(
                { error: "Dados incompletos." },
                { status: 400 }
            );
        }

        const payment = await createPayment({
            price: product.price
        });

        if (!payment?.data?.url) {
            return NextResponse.json(
                { error: "Erro ao gerar cobrança." },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            checkoutUrl: payment.data.url,
            paymentId: payment.data.id
        });
    } catch (err) {
        console.error("Erro no checkout:", err);

        return NextResponse.json(
            { error: "Erro interno no servidor." },
            { status: 500 }
        );
    }
}