interface OrdersType {
    shop: string;
    email: string;
    totalPrice: number;
    createdAt: string;
    firstName: string;
    city: string;
    country: string;
}

interface CustomTableProps {
    data: OrdersType[];
}

type OrdersIndex = keyof OrdersType;

export type { OrdersType, OrdersIndex, CustomTableProps };
