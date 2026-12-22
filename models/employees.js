
const sequelize = require('sequelize');
const db = require('../config/db');

const emp = db.define('Employee', {
    id: {
        type: sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    employeeCode: {
        type: sequelize.STRING,
        allowNull: false
    },
    fname: {
        type: sequelize.STRING,
        allowNull: false
    },
    lname: {
        type: sequelize.STRING,
        allowNull: false
    },
    gender: {
        type: sequelize.STRING,
        allowNull: false
    },
    dateOfBirth: {
        type: sequelize.DATEONLY,
        allowNull: false
    },
    email: {
        type: sequelize.STRING,
        allowNull: false
    },
    phone: {
        type: sequelize.STRING,
        allowNull: false
    },
    department: {
        type: sequelize.STRING,
        allowNull: false
    },
    position: {
        type: sequelize.STRING,
        allowNull: false
    },
    salary: {
        type: sequelize.DECIMAL(12, 2),
        allowNull: false
    },
    hiredDate: {
        type: sequelize.DATEONLY,
        allowNull: false
    },
    address: {
        type: sequelize.STRING,
        allowNull: false
    }
});

module.exports = emp;
