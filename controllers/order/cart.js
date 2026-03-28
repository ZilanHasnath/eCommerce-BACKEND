import cartModel from "../../models/cartModel.js";


export const addToCart = async (req, res) => {
    try {
        const { user, items, totalPrice } = req.body;
        let existingCart = await cartModel.findOne({ user });
        if (existingCart) {
            existingCart.items.push(...items);
            existingCart.totalPrice = totalPrice;
            await existingCart.save();
            return res.status(200).json({ message: "Cart updated successfully", cart: existingCart });
        }

        const myCart = new cartModel({ user, items, totalPrice });
        await myCart.save();
        res.status(201).json({ message: "Cart created successfully", cart: myCart });
    } catch (error) {
        res.status(500).json({ message: "Add to cart failed", error });
    }
};


export const cartItemDelete = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.body.user || req.query.user;

        if (!userId) return res.status(400).json({ message: "User ID required" });

        const updatedCart = await cartModel.findOneAndUpdate(
            { user: userId },
            { $pull: { items: { productId: Number(id) } } },
            { new: true }
        );

        if (!updatedCart) {
            return res.status(404).json({ message: "Cart not found for user" });
        }

        res.status(200).json({ message: "Item removed from cart", cart: updatedCart });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Delete failed", error: error.message });
    }
};


export const viewCart = async (req, res) => {
    try {
        const { id } = req.params;
        const myCart = await cartModel.findOne({ user: id });

        if (!myCart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        res.status(200).json({ message: "Cart fetched successfully", cart: myCart });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch cart", error });
    }
};
