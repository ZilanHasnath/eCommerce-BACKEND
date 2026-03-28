import User from "../../models/userModel.js";


export const profile = async (req, res) => {
    try {
        const { id } = req.params

        const user = await User.findById(id).select("-password")

        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }

        res.status(200).json({ message: "profile fetched", user })

    } catch (error) {
        res.status(500).json({ message: "failed to get profile", error })
    }
}

