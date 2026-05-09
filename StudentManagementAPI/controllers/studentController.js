const Student = require("../models/Student");


// CREATE STUDENT
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json(student);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};



// GET ALL STUDENTS WITH FILTER + PAGINATION
exports.getStudents = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        let filter = {};

        if (req.query.department) {
            filter.department = req.query.department;
        }

        const students = await Student.find(filter)
            .skip(skip)
            .limit(limit);

        res.status(200).json(students);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// GET SINGLE STUDENT
exports.getStudentById = async (req, res) => {
    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// SEARCH STUDENT BY NAME
exports.searchStudents = async (req, res) => {
    try {

        const name = req.query.name;

        const students = await Student.find({
            name: {
                $regex: name,
                $options: "i"
            }
        });

        res.status(200).json(students);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// PUT UPDATE
exports.updateStudent = async (req, res) => {
    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(updatedStudent);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};



// PATCH UPDATE
exports.patchStudent = async (req, res) => {
    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(updatedStudent);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};



// DELETE STUDENT
exports.deleteStudent = async (req, res) => {
    try {

        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// SOFT DELETE
exports.deactivateStudent = async (req, res) => {
    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            {
                isActive: false
            },
            {
                new: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deactivated",
            student
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};