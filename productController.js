const Product = require('../models/productModel');
const fs = require('fs');
const path = require('path');

exports.getAllProducts = (req, res) => {
  Product.getAll((err, results) => {
    if (err) throw err;
    res.render('index', { products: results });
  });
};

exports.showAddForm = (req, res) => {
  res.render('add');
};

exports.createProduct = (req, res) => {
  const { name, category, price, stock } = req.body;
  const image = req.file ? req.file.filename : null;

  const newProduct = { name, category, price, stock, image };

  Product.create(newProduct, (err) => {
    if (err) throw err;
    res.redirect('/');
  });
};

exports.showEditForm = (req, res) => {
  Product.getById(req.params.id, (err, results) => {
    if (err) throw err;
    res.render('edit', { product: results[0] });
  });
};

exports.updateProduct = (req, res) => {
  const { name, category, price, stock } = req.body;

  Product.getById(req.params.id, (err, results) => {
    if (err) throw err;

    const oldProduct = results[0];
    let image = oldProduct.image;

    if (req.file) {
      if (oldProduct.image) {
        const oldImagePath = path.join(__dirname, '../public/uploads/', oldProduct.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      image = req.file.filename;
    }

    const updatedProduct = { name, category, price, stock, image };

    Product.update(req.params.id, updatedProduct, (err) => {
      if (err) throw err;
      res.redirect('/');
    });
  });
};

exports.deleteProduct = (req, res) => {
  Product.getById(req.params.id, (err, results) => {
    if (err) throw err;

    const product = results[0];

    if (product.image) {
      const imagePath = path.join(__dirname, '../public/uploads/', product.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    Product.delete(req.params.id, (err) => {
      if (err) throw err;
      res.redirect('/');
    });
  });
};



