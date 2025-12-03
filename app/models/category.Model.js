const sql = require("./db.js");

const Categories = function (categorys) {
    this.cat_name = categorys.cat_name;
};

Categories.getAll = result => {
    sql.query("select * from categorys", (err, res) => {
        if (err) {
            console.log("Error: ", err);
            result(null, err);
            return;
        }
        
        console.log("Categories: ", res);
        result(null, res)
    });
};

Categories.create = (newCategories, result) => {
    console.log(newCategories)
    sql.query("INSERT INTO categorys SET ?", newCategories, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        result(null, { id: response.insertid, ...newCategories });
    });
};

Categories.updateById = (id, updateCategories, result) => {
    sql.query( "UPDATE categorys SET ? WHERE id = ?", [updateCategories, id], (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }

        if (response.affectedRows == 0) {
            // Categories not found with the specified id
            result({ kind: "not_found"}, null);
            return;
        }

        result(null, { id: id, ...updateCategories });
    }
    );
};

// Static method to delete a category by id 
Categories.remove = (id, result) => {
    sql.query("DELETE from categorys WHERE id = ?", id, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }

        if (response.affectedRows == 0) {
            // Categories not found with the specified id
            result({ kind: "not_found" }, null);
            return;
        }

        result(null, response);
    });
};

module.exports = Categories;