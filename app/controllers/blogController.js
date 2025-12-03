const Blog = require("../models/blogModel.js");

exports.findAll = (req, res) => {
    Blog.getAll ((err, data) => {
        if (err)
            res.status(500).send ({
                message:err.message || "Error fetch products"
            });
        else res.send(data);
    });
};