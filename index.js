
const express = require('express');
const app = express();

const db = require('./config/db');
const Employee = require('./models/employees');
const { Op } = require('sequelize');

// VIEW ENGINE
app.set('view engine', 'ejs');

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// HOME PAGE
app.get('/', (req, res) => {
    res.render('home');
});

// DISPLAY ADD EMPLOYEE FORM
app.get('/addemployee', (req, res) => {
    res.render('addemployee');
});

// CREATE EMPLOYEE
app.post('/addemployee', async (req, res) => {
    try {
        console.log('Submitted employee data:', req.body);

        const requiredFields = [
            'employeeCode',
            'fname',
            'lname',
            'gender',
            'dateOfBirth',
            'email',
            'phone',
            'department',
            'position',
            'salary',
            'hiredDate',
            'address'
        ];

        const missingFields = requiredFields.filter(field =>
            !req.body[field] || !String(req.body[field]).trim()
        );

        if (missingFields.length > 0) {
            return res.status(400).send(
                'Missing required fields: ' + missingFields.join(', ')
            );
        }

        const {
            employeeCode,
            fname,
            lname,
            gender,
            dateOfBirth,
            email,
            phone,
            department,
            position,
            salary,
            hiredDate,
            address
        } = req.body;

        await Employee.create({
            employeeCode,
            fname,
            lname,
            gender,
            dateOfBirth,
            email,
            phone,
            department,
            position,
            salary,
            hiredDate,
            address
        });

        res.redirect('/employees');

    } catch (error) {
        console.error('Employee creation error:', error);
        res.status(400).send(error.message);
    }
});

// READ AND SEARCH EMPLOYEES
app.get('/employees', async (req, res) => {
    try {
        const search = req.query.search || '';

        const employees = await Employee.findAll({
            where: search.trim() ? {
                [Op.or]: [
                    { employeeCode: { [Op.like]: `%${search}%` } },
                    { fname: { [Op.like]: `%${search}%` } },
                    { lname: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                    { department: { [Op.like]: `%${search}%` } },
                    { position: { [Op.like]: `%${search}%` } }
                ]
            } : {}
        });

        res.render('employees', {
            employees: employees,
            search: search
        });

    } catch (error) {
        console.error('Employee search error:', error);
        res.status(500).send(error.message);
    }
});

// SHOW EDIT EMPLOYEE FORM
app.get('/editemployee/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);

        if (!employee) {
            return res.status(404).send('Employee not found');
        }

        res.render('editemployee', {
            employee: employee
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).send(error.message);
    }
});

// UPDATE EMPLOYEE
app.post('/updateemployee/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);

        if (!employee) {
            return res.status(404).send('Employee not found');
        }

        await employee.update({
            employeeCode: req.body.employeeCode,
            fname: req.body.fname,
            lname: req.body.lname,
            gender: req.body.gender,
            dateOfBirth: req.body.dateOfBirth,
            email: req.body.email,
            phone: req.body.phone,
            department: req.body.department,
            position: req.body.position,
            salary: req.body.salary,
            hiredDate: req.body.hiredDate,
            address: req.body.address
        });

        res.redirect('/employees');

    } catch (error) {
        console.error(error.message);
        res.status(400).send(error.message);
    }
});

// DELETE EMPLOYEE
app.post('/deleteemployee/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);

        if (!employee) {
            return res.status(404).send('Employee not found');
        }

        await employee.destroy();

        res.redirect('/employees');

    } catch (error) {
        console.error(error.message);
        res.status(500).send(error.message);
    }
});

// START SERVER
db.sync()
    .then(() => {
        app.listen(5000, () => {
            console.log(
                'Employee Management System running at http://localhost:5000'
            );
        });
    })
    .catch(error => {
        console.error('Database error:', error);
    });
