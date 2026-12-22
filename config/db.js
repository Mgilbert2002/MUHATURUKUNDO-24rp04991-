const sequelize = require ('sequelize');
const db = new sequelize('employee_db','root','',{
host:'localhost',
dialect:'mysql',
logging:true
});

module.exports = db;