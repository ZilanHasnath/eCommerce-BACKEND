import User from "../../models/userModel.js";


export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }

        if (password !== user.password) {
            return res.status(400).json({ message: "Recheck the information again" })
        }

        res.status(200).json({ 
            message: "login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        res.status(500).json({ message: "Login failed", error })
    }
}
