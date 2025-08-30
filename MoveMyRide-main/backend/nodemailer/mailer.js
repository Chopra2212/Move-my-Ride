const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: "bhavik0359.be21@chitkara.edu.in",
        pass: "ehvc tafl oqio iqlb"
    }
});


const sendApprovalEmail = (to, car) => {
    const mailOptions = {
        from: "bhavik0359.be21@chitkara.edu.in",
        to: to,
        subject: 'Car Blocking',
        text: `Your car with Plate Number: ${car.Plate} is blocking another car. Please move your car`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log('Error while sending email: ', error);
        }
        console.log('Email sent: ' + info.response);
    });
};

module.exports = sendApprovalEmail;
