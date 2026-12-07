import Cart from "../model/cart.model.js"
export const addToCart = async (req, res)=>{
    try{
        
        const body = req.body;
       const cartItem =  await Cart.create(body);

       res.status(201).json({message: "Item added to cart successfully", success: true, data: cartItem});

    }catch(err){
        console.log(err)
        res.json({
            message: err?.message|| "Something went wrong",
             success: false
            })
    }
}

export const removeCartItems = async (req, res)=>{
    try{
        const {id}= req.params;
        const cartItem = await Cart.findByIdAndDelete(id);
         res.status(201).json({message: "Item removed from cart successfully", success: true, data: cartItem});

    }catch(err){
        console.log(err)
        res.json({
            message: err?.message|| "Something went wrong",
             success: false
            })
    }
}

export const clearCartItems = async (req, res)=>{
    try{
        req.body

    }catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const updateCart = async (req, res)=>{
    try{
        const {id,type}= req.params;
        
        if(!id || !type) return
        if (type === "increment") {

        }else if (type === "decrement") {

        }else{
            return
        }

    }catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const getAllCartItems = async (req, res)=>{
    try{
        const cartItems = await Cart.find({});
         res.status(200).json(
            {
                message: "Cart items retrieved successfully",
                 success: true, data: cartItems
            }
        );

    }catch(err){
        console.log(err)
        res.json({
            message: err?.message|| "Something went wrong Cart items retrieved",
             success: false
            })
    }
}

export const getSingleCart = async (req, res)=>{
    try{
        const {id}= req.params;
        const cartItems = await Cart.findById(id);
         res.status(200).json(
            {
                message: "Cart items retrieved successfully",
                 success: true, data: cartItems
            }
        );

    }catch(err){
        console.log(err)
        res.json({
            message: err?.message|| "Something went wrong ",
             success: false
            })
    }
}