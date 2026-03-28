import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            productId: { type: Number, required: true },
            title: { type: String, required: true },
            price: { type: Number, required: true },
            image: { type: String, required: true },
            quantity: { type: Number, default: 1 },
            options: {
                type: Map,
                of: String
            }
        }
    ],
    totalPrice: { type: Number, required: true },
    address: { type: String, required: true },
    paymentMethod: { type: String, default: 'COD' },
    status: { type: String, default: 'Pending' },
},

    { timestamps: true });

export default mongoose.model('Order', orderSchema);

