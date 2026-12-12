const m_user = require('../models/m_user')

module.exports =
{

    halaman_login: (req, res) => {
        res.render('auth/login', {
            req: req,
        })
    },



    proses_login: async (req, res) => {
        let username = req.body.form_username
        let password = req.body.form_password

        // ambil data dari db, table user
        let username_exist = await m_user.cari_username(username)

        // cek ke database table user apakah username ini exist

        // jika username tidak exist, maka kembalikan ke login & kirim responnya
        if (username_exist.length < 1) {
            let isi_pesan = `username ${username} tidak exist`
            res.redirect(`/auth/login?notif=${isi_pesan}`)
        }
        
        // jika username exist, maka cek password benar atau salah
        else {
            // jika password salah, maka kembalikan ke login & kirim responnya
            // jika password benar, maka arahkan ke halaman dashboard
            res.send(`username ${username} exist`)
        }
    },


}