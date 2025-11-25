import { PaymentType } from "../types/PaymentType";

const ABACATE_API = process.env.ABACATEPAY_API!;
const API_KEY = process.env.ABACATEPAY_API_KEY!; 

export async function createPayment(data: PaymentType) {
    try {
        const response = await fetch(ABACATE_API, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                description: "Pedido no site",
                frequency: "ONE_TIME",
                methods: ["PIX"],
                products: [{
                    "externalId":"pedido_" + Date.now(),
                    "name":"Produto Teste",
                    "quantity": 1,
                    "price": (Number(data.price) * 100)
                }],
                returnUrl: "http://localhost:3000/pagamento-finalizado",
                completionUrl: "http://localhost:3000/pagamento-finalizado",
                metadata: {
                    externalId: "pedido_" + Date.now()
                }
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error("AbacatePay error:", error);
            return null;
        }

        const dataResp = await response.json();
        console.log("AbacatPay response:", dataResp);
        return dataResp;
    } catch (error) {
        console.error("Erro ao criar pagamento AbacatePay:", error);
        return null;
    }
}