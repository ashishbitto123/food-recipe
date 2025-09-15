const express = require('express');
const recipeController = require('../Controllers/recipeController');

const router = new express.Router();

// Fix route path: No dot before slash
router.get('/allRecipes', recipeController.getAllRecipes);

module.exports = router;
