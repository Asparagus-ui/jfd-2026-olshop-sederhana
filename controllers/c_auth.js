const bcrypt = require('bcryptjs')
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
        let formPassword = req.body.form_password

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
            let passwordDB = username_exist[0].password
            let passwordCocok = bcrypt.compareSync(formPassword, passwordDB)

            // jika password benar, maka arahkan ke halaman dashboard
            if (passwordCocok) {
                req.session.user = username_exist
                res.redirect('/dashboard')
            } else {
                // jika password salah, maka kembalikan ke login & kirim responnya
                let isi_pesan = `password salah`
                res.redirect(`/auth/login?notif=${isi_pesan}`)
            }
        }
    },



    cek_login: function(req, res, next) {
        if (req.session.user) {
            next()
        } else {
            // lempar ke halaman login
            let pesan = `Sesi anda habis! silakan login dulu`
            res.redirect(`/auth/login?notif=${pesan}`)
        }
    },


}