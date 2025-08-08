"use client";
import { Typography, Card } from "antd";
import CustomTable from "./components/CustomTable/CustomTable";
import Image from "next/image";
import { OrdersType } from "./types/order";
import { useEffect, useState } from "react";
import { getOrders } from "@/services/ordersService";

const { Title } = Typography;

export default function Home() {
    const [orders, setOrders] = useState([])

    useEffect(() => {
        const handleGetOrders = async () => {
            const ordersData = await getOrders();
            const ordersWithKey = ordersData.map((order: OrdersType, index: number) => {
                const date = new Date(order.createdAt);
                return {
                    ...order,
                    createdAt: date.toLocaleDateString("pt-BR"),
                    key: String(index),

                }
            });
            setOrders(ordersWithKey)
        }

        handleGetOrders();
    }, [])

    const originalWarn = console.warn;
    console.warn = (...args) => {
        if (
            typeof args[0] === 'string' &&
            args[0].includes('antd v5 support React is 16 ~ 18')
        ) {
            return;
        }
        originalWarn(...args);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-start px-4 py-10">
            <div className="flex items-center w-full max-w-6xl">
                <div className="relative w-36 h-36">
                    <Image
                        src="/imgs/logo.png"
                        fill
                        alt="Logo"
                        className="object-contain"
                        priority
                    />
                </div>
                <Title
                    level={2}
                    className="justify-center border-b-3 border-[var(--highlight-color)] !m-0"
                >
                    Pedidos dos clientes
                </Title>
            </div>

            <div className="w-full max-w-6xl">
                <Card className="rounded-2xl shadow-lg">
                    <CustomTable data={orders} />
                </Card>
            </div>
        </div>
    );
}
