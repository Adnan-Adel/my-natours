const mongoose = require('mongoose');
const dotenv = require('dotenv');

process.on('uncaughtException', err => {
    // console.log(err.name, err.message);
    console.log('UNCAUGHT EXCEPTION!! shutting down...');
    console.log(err);
    process.exit(1);
});


dotenv.config({ path: './config.env', quiet: true });

const app = require('./app');

// const DB = process.env.DATABASE.replace(
//     '<PASSWORD>',
//     process.env.DATABASE_PASSWORD
// );

const DB = process.env.DATABASE_LOCAL;

const port = process.env.port || 3000;
let server;
async function startServer() {
    await mongoose.connect(DB);
    console.log('DB connection successfully!');
    server = app.listen(port, () => {
        console.log(`app running on port ${port}...`);
    });
}

startServer().catch((err) => {
    console.log('failed to start app: ', err);
    process.exit(1);
});

process.on('unhandledRejection', err => {
    // console.log(err.name, err.message);
    console.log('UNHANDLED REJECTION!! shutting down...');
    console.log(err);
    server.close(() => {
        process.exit(1);
    });
});