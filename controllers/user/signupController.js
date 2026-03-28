import User from "../../models/userModel.js"



export const signup = async (req, res) => {
    try {
        const { name, email, phone, password, address } = req.body
        const account = new User({ name, email, phone, password, address })

        await account.save()
        res.status(201).json({ message: "Signup successfully", account })

    } catch (error) {
        res.status(500).json({ message: "signup failed", error })
    }
}
