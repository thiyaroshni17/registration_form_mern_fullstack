const express = require('express')
const userauth = require('../middleware/userauth')
const { isauth, userdata } = require('../controller/usercontroller')
const getRouter = express.Router()


getRouter.get('/isauth',userauth,isauth)
getRouter.get('/data',userauth,userdata)

module.exports = getRouter