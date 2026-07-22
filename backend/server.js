const express = require('express');
// const path= require ('path');
// import fileupload from 'express-fileupload';
const bodyParser = require('body-parser');
const cors = require('cors');
const http = require("http");
const {initMongoDB} = require('./config/db');
const config = require("./config/config")
const adminAuthRoutes = require("./routes/routes")
const  employeeRoutes = require("./routes/routes")

const port = config.PORT || 8008;
const MongoURI = config.MONGOURI;
const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.json());
app.use(express.urlencoded({
  extended: false
}));
app.get('/', (req, res) => {
  res.json(
    `Server is Running.`
  )
});
app.use('/v1', adminAuthRoutes);
app.use('/v1', employeeRoutes);

app.listen(port, () => {
  console.log("Server running to the port", port)
  initMongoDB(MongoURI)

}).on('error', (e) => {
  console.error("Server listen to the port", e)
})

module.exports = app;