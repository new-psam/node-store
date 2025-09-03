'use strict';

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const router = express.Router();

// conecta ao Banco
mongoose.connect('mongodb+srv://marcelinops_db_user:GILgTjxBOGbvwuV8@nodestore.88rtexx.mongodb.net/?retryWrites=true&w=majority&appName=NodeStore');

// Carrega os Models
const Product = require('./models/product');

//carrega as rotas
const  indexRoute  = require('./routes/index-route');
const productRoute = require('./routes/product-route');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));

app.use('/', indexRoute);
app.use('/products', productRoute);
//app.use('/products', put);
//app.use('/products', del);

module.exports = app;