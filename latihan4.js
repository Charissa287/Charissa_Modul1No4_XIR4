const express = require("express") 
const bodyParser = require("body-parser") 
const cors = require("cors") 
const app = express() 

app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.use(cors())

app.post("/bmi", (req, res) => {
    let berat = Number(req.body.berat)
    let tinggi = Number(req.body.tinggi) / 100 
    let bmi = berat / (tinggi * tinggi)

    let status = ""
    if (bmi < 18.5) status = "Kekurangan berat badan"
    else if (bmi < 24.9) status = "Normal (ideal)"
    else if (bmi < 29.9) status = "Kelebihan berat badan"
    else status = "Kegemukan (obesitas)"

    let response = {
        berat: berat,
        tinggi: tinggi,
        bmi: bmi.toFixed(2), //agar angka lebih rapi (tidak terlalu panjang)
        status: status
    }

    res.json(response)
})
app.listen(8000, () => {
    console.log("Server run on port 8000");
})