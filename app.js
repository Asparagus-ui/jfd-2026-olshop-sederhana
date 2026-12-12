const express = require('express');
const app = express()
const port = 3000

let c_beranda = require('./controllers/c_beranda')
let c_auth = require('./controllers/c_auth')

app.set('view engine', 'ejs')
app.set('views', './views_html')
app.use( express.urlencoded({extended:false}) )
app.use( express.static('public') )

app.get('/', c_beranda.halaman_awal)
app.get('/auth/login', c_auth.halaman_login)
app.post('/auth/proses-login', c_auth.proses_login)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})