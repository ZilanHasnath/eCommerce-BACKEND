import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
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


    totalPrice: { type: Number, default: 0 }
},

    { timestamps: true });

export default mongoose.model('Cart', cartSchema);

