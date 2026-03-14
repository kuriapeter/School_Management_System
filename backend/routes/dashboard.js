const express = require("express")
const router = express.Router()
const db = require("../config/db")

router.get("/stats", async (req, res) => {

try {

const studentsQuery = "SELECT COUNT(*) AS totalStudents FROM students"
const teachersQuery = "SELECT COUNT(*) AS totalTeachers FROM teachers"
const classesQuery = "SELECT COUNT(*) AS totalClasses FROM classes"
const feesQuery = "SELECT SUM(amount) AS totalFees FROM fees"

db.query(studentsQuery, (err, students) => {

if(err) return res.status(500).json(err)

db.query(teachersQuery, (err, teachers) => {

if(err) return res.status(500).json(err)

db.query(classesQuery, (err, classes) => {

if(err) return res.status(500).json(err)

db.query(feesQuery, (err, fees) => {

if(err) return res.status(500).json(err)

res.json({

students: students[0].totalStudents,
teachers: teachers[0].totalTeachers,
classes: classes[0].totalClasses,
fees: fees[0].totalFees || 0

})

})

})

})

})

} catch (error) {

res.status(500).json(error)

}

})

module.exports = router