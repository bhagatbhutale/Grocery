
import User from "../models/User.js"

// Update User CartData : /api/cart/update 
export const updateCart = async (req, res)=> {
    try {
        const { userId, cartItems } = req.body
        await User.findByIdAndUpdate(userId, {cartItems})
        res.json({success: true, message: "cart Updated"})
    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message})
    }
}



// export const updateCart = async (req, res) => {
//   try {
//     const { userId, cartItems } = req.body;

//     if (!userId) {
//       return res.json({ success: false, message: "Unauthorized" });
//     }

//     if (!cartItems || Object.keys(cartItems).length === 0) {
//       return res.json({ success: true, message: "Empty cart ignored" });
//     }

//     await User.findByIdAndUpdate(userId, { cartItems });

//     res.json({ success: true, message: "Cart updated" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };































