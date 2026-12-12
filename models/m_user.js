const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi


module.exports = 
{
    cari_username: function(form_username) {
        let syntaxSQL = mysql.format(
            `SELECT * FROM user WHERE username = ?;`,
            [form_username]
        )
        return eksekusi(syntaxSQL)
    }
}