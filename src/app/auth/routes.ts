
import { Router, json } from 'express';
import { login, signup } from './controller';

export const router = Router();

router.post('/login', json(), login);
router.post('/signup', signup);


router.get('/login', (req, res) => {
    // crear handlebars de login
    res.render('login');
})

router.get('.logout', (req, res) => {
    // borrar la cookie
    res.clearCookie('');
    res.redirect('/');
})

router.get('/login/google', (req, res) => {
    // iniciar proceso con google
});

router.get('/google/callback', (req, res) => {
    // recibimos codigo de google
});


export default router;

