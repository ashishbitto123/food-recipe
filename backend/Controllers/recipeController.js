const Recipe = require("../Models/recipeModel");

// Get all recipes from DB
exports.getAllRecipes = async (req, res) => {
    console.log("Inside getAllRecipes");

    try {
        const allRecipes = await Recipe.find();
        res.status(200).json(allRecipes);  // Send the fetched data in the response
    } catch (err) {
        res.status(500).json({ error: err.message });  // Send error message
    }
};
