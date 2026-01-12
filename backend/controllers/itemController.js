const Item=require("../models/Item");

//Add items
exports.addItem=async(req,res)=>{
    const {name,description,price,quantity}=req.body;
    
    const item=await Item.create({
        name,
        description,
        price,
        quantity
    });

    res.json(item);
};


// Get All Items
exports.getItems = async (req, res) => {
  const items = await Item.findAll();
  res.json(items);
};



//Buy Item
exports.buyItem=async(req,res)=>{
    const {id,count}=req.body;

    const item=await Item.findByPk(id);

    if(item.quantity<count){
        return res.status(400).json({message:"Not enough quantity"});
    }

    item.quantity-=count;
    await item.save();

    res.json(item);
}