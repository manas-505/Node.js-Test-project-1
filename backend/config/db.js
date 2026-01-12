const {Sequelize}=require("sequelize");

const sequelize=new Sequelize("testDB","root","123456",{
    host:"localhost",
    dialect:"mysql"
});

module.exports=sequelize;