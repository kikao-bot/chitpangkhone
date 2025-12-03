const Categories = require("../models/category.Model.js");

exports.findAll = (req, res) => {
    Categories.getAll ((err, data) => {
        if (err)
            res.status(500).send ({
                message:err.message || "Error fetch categorys"
            });
        else res.send(data);
    });
};

// controller method to create a new category
exports.create = (req, res) => {
    // Validate request
    if (!req.body.cat_name) {
        res.status(400).send({ message: "Category name, price, and category ID cannot be empty!"});
        return;
    }

    // create a category object
    const newCategories = new Categories({
        cat_name: req.body.cat_name
        
    });

    //save the category in the database
    Categories.create(newCategories, (error, data) => {
        if (error) {
            res.status(500).send({ message: error.message || "Some error occurred while creating the category." });
        } else {
            res.status(201).send(data);
        }
    });
};

// controller method to update a category
exports.update = (req, res) => {
    //Validate request
    if (!req.body) {
        res.status(400).send({ message: "Data to update cannot be empty!" });
        return;
    }
    //update the category in the database
    Categories.updateById(req.params.id, req.body, (error,data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Category with id ${req.params.id} not found.` });
            } else {
                res.status(500).send({ message: `Error updating category with id ${req.params.id}` });
            }
        } else {
            res.send(data);
        }
    });
};

// controller method to delete a category
exports.delete = (req, res) => {
    //Delete the category from the database
    Categories.remove(req.params.id, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Category with id ${req.params.id} not found.` });
            } else {
                res.status(500).send({ message: `Could not delete category with id ${req.params.id}` });
            }
        } else {
            res.send({ message: "Category was deleted successfully!" });
        }
    });
};