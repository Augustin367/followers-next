"use client";

import { useState } from "react";
import { Button } from "./ui/button";

export function PaymentButton({ amount }: { amount: number }) {
    const [loading, setLoading] = useState(false);

    async function handlePayment() {
        setLoading(true);

        const res = await fetch("api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product: { price: amount.toString() } })
        });

        const data = await res.json();

        if (data.checkoutUrl) {
            const paymentWindow = window.open(data.checkoutUrl, "_blank");
            const timer = setInterval(() => {
                if (paymentWindow?.closed) {
                    clearInterval(timer);
                    setLoading(false);
                }
            }, 500);
        } else {
            alert("Erro ao iniciar pagamento");
            setLoading(false);
        }
    };

    return (
        <Button
            onClick={handlePayment}
            disabled={loading}
            className="cursor-pointer"
        >
            {loading ? "Processando..." : "Pagar agora"}
        </Button>
    );
};