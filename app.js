const express   = require('express');
const app       = express()
const port      = 3000
const session   = require('express-session')

let c_beranda   = require('./controllers/c_beranda')
let c_auth      = require('./controllers/c_auth')
let cekLogin    = c_auth.cek_login
let c_dashboard = require('./controllers/c_dashboard')
let c_produk    = require('./controllers/c_produk')

// settingan untuk data session login
app.use( session({
    secret: 'rahasia',
    resave: true,
    saveUninitialized: false,
    cookie: {
        maxAge: (1000 * 60) * 30
        // batas session expired:
        // 1000 milidetik * 60 = 1 menit
        // 1 menit * 30 = 1/2 jam
    }
}))

app.set('view engine', 'ejs')
app.set('views', './views_html')
app.use( express.urlencoded({extended:false}) )
app.use( express.static('public') )

app.get('/', c_beranda.halaman_awal)
app.get('/auth/login', c_auth.halaman_login)
app.post('/auth/proses-login', c_auth.proses_login)

app.get('/dashboard', cekLogin, c_dashboard.halaman_utama)
app.get('/produk', cekLogin, c_produk.halaman_utama)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})