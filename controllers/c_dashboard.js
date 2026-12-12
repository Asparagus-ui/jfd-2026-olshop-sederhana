module.exports =
{

    halaman_utama: (req, res) => {
          res.render('dashboard/index', {
            req: req,
        })
    },

}