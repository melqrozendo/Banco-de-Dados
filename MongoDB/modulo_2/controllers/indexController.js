exports.renderizarPage = async (req, res) => {
    try {
        // O express vai procurar 'inde.ejs' dentro da pasta 'views'
        res.render('index');
    } catch (error) {
        res.status(500).send('Erro ao renderizar a página');
    }
}