const dotenv =require('dotenv')
dotenv.config({ path: `./env/.env.${process.env.NODE_ENV}` })
// require('dotenv').config({path:`./env/.env.${process.env.NODE_ENV}`})

var EnvName = process.env.NODE_ENV;
console.log('EnvName : api : ', EnvName);
const Key = {
    FRONT_URL: process.env.FRONT_URL,
    PORT: process.env.PORT,
    MONGOURI: process.env.MONGOURI,
    SECRET_KEY: process.env.SECRET_KEY,
    Decryptkey: process.env.Decryptkey,
    backUrl: process.env.backUrl,
    ImgUrl: process.env.ImgUrl,
}



module.exports = Key;