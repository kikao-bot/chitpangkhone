const sql = require("./db.js");

const Product = function (product) {
    this.pro_name = product.pro_name;
    this.price = product.price;
    this.cat_id = product.cat_id;
};

Product.getAll = result => {
    sql.query("select * from products", (err, res) => {
        if (err) {
            console.log("Error: ", err);
            result(null, err);
            return;
        }
        
        console.log("Product: ", res);
        result(null, res)
    });
};

Product.create = (newProduct, result) => {
    console.log(newProduct)
    sql.query("INSERT INTO products SET ?", newProduct, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        result(null, { id: response.insertid, ...newProduct });
    });
};

Product.updateById = (id, updateProduct, result) => {
    sql.query( "UPDATE products SET ? WHERE id = ?", [updateProduct, id], (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }

        if (response.affectedRows == 0) {
            // Product not found with the specified id
            result({ kind: "not_found"}, null);
            return;
        }

        result(null, { id: id, ...updateProduct });
    }
    );
};

// Static method to delete a product by id 
Product.remove = (id, result) => {
    sql.query("DELETE from products WHERE id = ?", id, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }

        if (response.affectedRows == 0) {
            // Product not found with the specified id
            result({ kind: "not_found" }, null);
            return;
        }

        result(null, response);
    });
};

module.exports = Product;