const express = require('express');
const app = express()
const port = 3000

let c_beranda = require('./controllers/c_beranda')

app.set('view engine', 'ejs')       //setting penggunaan template engine untuk express
app.set('views', './views_html')    //setting penggunaan folder untuk menyimpan file .ejs
app.use( express.urlencoded({extended:false}) )

app.get('/', c_beranda.halaman_awal)

app.listen(port, () =>) {
    console.log(`example app listening on port ${port}`);
    
}