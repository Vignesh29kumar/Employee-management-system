const CryptoJS =require ('crypto-js');
const config =require ('./config/config');
const bcrypt =require( 'bcryptjs');

 const isEmpty = (value) =>
    value === undefined ||
    value === null ||
    (typeof value === "object" && Object.keys(value).length === 0) ||
    (typeof value === "string" && value.trim().length === 0) ||
    (typeof value === "string" && value === "0") ||
    (typeof value === "string" && value === "error") ||
    (typeof value === "number" && value === 0) ||
    (Array.isArray(value) === true && value.length === 0);

 const encryptData = (data, sec_key) => {
    console.log("data, sec_key", data, sec_key)
    try {
        const encJson = CryptoJS.AES.encrypt(JSON.stringify(data), sec_key ?? config.secret_Key).toString();
        const encData = CryptoJS.enc.Base64.stringify(
            CryptoJS.enc.Utf8.parse(encJson)
        );
        return encData;
    }
    catch (err) {
        console.log('Encrypt err', err);
        return {}
    }
}

 const decryptData = (data, sec_key, key) => {
    console.log("sec_key -->", data, sec_key, key)
    try {
        if (isEmpty(data)) {
            return data;
        }
        if (key) {
            return CryptoJS.AES.decrypt(data, sec_key ?? config.secret_Key).toString(CryptoJS.enc.Utf8)
        }
        else {

            let decData = CryptoJS.enc.Base64.parse(data)?.toString(CryptoJS.enc.Utf8);
            let bytes = CryptoJS.AES.decrypt(decData, sec_key ?? config.secret_Key).toString(CryptoJS.enc.Utf8);
            console.log("bytesbytes", bytes);

            return JSON.parse(bytes)
        }
    }
    catch (e) {
        console.log("Error in Decryptdata", e);
        return data;
    }
}
 const sendResponse = async (reqRes = {}, statusCode, data, isEncrypt = false) => {
    let res = reqRes?.res ?? reqRes, req = reqRes?.req ?? reqRes;
    if (isEncrypt) {
        let SecretKey = req?.randomKey ? req?.randomKey : config.secret_Key
        return res.status(statusCode).json(encryptData(data, SecretKey));
    }
    else {
        return res.status(statusCode).json(data);
    }
}

 function catchErrorResponse(reqRes = {}, error, isEncrypt = false) {
    console.error("catchErrorResponse_message", isEncrypt);
    if (isEncrypt) {
        return reqRes?.res.status(400).json(encryptData({ status: false, message: error?.message, error: "error" }))
    }
    return reqRes?.res.status(400).json({ status: false, message: error?.message, error: "error" })
}

 const numberChange = (data) => {
    try {
        return (isNaN(Number(data)) ? 0 : Number(data))
    }
    catch (err) {
        console.log('numberChange_error', err)
        return 0;
    }
}
 const paginationQuery = (query = {}) => {
    try {

        let pagination = {
            skip: 0,
            limit: 10,
            page: 1
        }


        if (!isEmpty(query) && !isEmpty(query.page) && !isEmpty(query.limit)) {
            pagination['skip'] = numberChange((query.page - 1) * query.limit);
            pagination['limit'] = numberChange(query.limit)
            pagination['page'] = numberChange(query.page)
        }

        return pagination;
    }
    catch (err) {
        console.log("paginationQuery_err", err)
    }
}

 const bcryptCompare = async (password, dbpassword) => {
    console.log("bcryptcompare", password, dbpassword)
    try {
        var bcryptData = await bcrypt.compare(password, dbpassword)
        console.log("bcryptData", bcryptData)
        return bcryptData;
    } catch (e) {
        console.log("bcryptcompare_error", e)
        return false;
    }
};

 const bcryptHash = async (password) => {
    console.log("password", password)
    try {
        const hash = await bcrypt.hash(password, 10)
        return hash;
    } catch (error) {
        console.log("bcrypthash_error", error)
        return false;
    }
}
module.exports = {isEmpty, encryptData, decryptData, sendResponse, catchErrorResponse, paginationQuery,bcryptCompare, bcryptHash, numberChange}