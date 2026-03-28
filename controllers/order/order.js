import orderModel from "../../models/orderModel.js";


export const orderCreate = async (req, res) => {
    try {
        const { user, items, totalPrice, address, paymentMethod, status } = req.body;
        const myOrder = new orderModel({ user, items, totalPrice, address, paymentMethod, status });
        await myOrder.save();
        res.status(201).json({ message: "Order placed successfully", order: myOrder });
    } catch (error) {
        res.status(500).json({ message: "Order creation failed", error });
    }
};


export const viewOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const myOrders = await orderModel.find({ user: id });

        if (!myOrders || myOrders.length === 0) {
            return res.status(404).json({ message: "No orders found" });
        }

        res.status(200).json({ message: "Orders fetched successfully", orders: myOrders });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch orders", error });
    }
};
