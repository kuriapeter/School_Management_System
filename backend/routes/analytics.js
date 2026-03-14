const express = require("express")
const router = express.Router()
const db = require("../config/db")

// STUDENTS PER MONTH
router.get("/students-growth",(req,res)=>{

const sql = `
SELECT 
MONTH(created_at) as month,
COUNT(*) as total
FROM students
GROUP BY MONTH(created_at)
ORDER BY MONTH(created_at)
`

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})


// FEES PER MONTH
router.get("/fees-collection",(req,res)=>{

const sql = `
SELECT 
MONTH(payment_date) as month,
SUM(amount) as total
FROM fees
GROUP BY MONTH(payment_date)
ORDER BY MONTH(payment_date)
`

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

module.exports = router