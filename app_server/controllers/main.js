/*Get Homepage*/
const index=(req, res) => {
res.render('index', { title: 'Es' });
};
module.exports = {index};