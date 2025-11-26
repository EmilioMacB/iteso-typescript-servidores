import { Request, Response } from 'express';
import { mailer } from "./model";
import { Options } from 'nodemailer/lib/mailer';


export function sendEmail(req: Request, res: Response) {
    const mailOptions : Options= {
        from: process.env.EMAIL_USER,
        to: req.query.email as string,
        subject: 'Tienes un nuevo correo',
        html: '<p>Hola, este es un correo de ejemplo</p>',
        text: 'Hola, este es el texto plano'
       
    }

    mailer.sendMail(mailOptions).then(() => {
        res.send("mail enviado correctamente")
    }).catch((e) => {
        res.send("Falto identificar la cuenta destino. Ejemplo ?email=tu+correo@gmail.com")
        console.log(req.query.email)
        console.log(e)
    })
}