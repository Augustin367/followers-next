export type ProductType = {
    id: string;
    title: string;
    subtitle: string;
    quantity: {
        value: (string | number)[];
        type: string;
    };
    price: {
        type: string;
        value: number[];
    };
    CreatedAt: string;
};