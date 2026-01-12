const express=require("express");
const router=express.Router();

const itemController=require("../controllers/itemController");

router.post("/add",itemController.addItem);
router.get("/",itemController.getItems);
router.post("/buy",itemController.buyItem);

module.exports=router;