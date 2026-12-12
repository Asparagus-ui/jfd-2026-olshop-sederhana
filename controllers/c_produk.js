module.exports =
{

    halaman_utama: (req, res) => {
        res.render('produk/index', {
            req: req,
        })
    },

}