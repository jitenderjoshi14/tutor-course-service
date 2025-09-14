// controllers/categoryController.js
const Category = require('../models/category');

// Get all active categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).select('name description thumbnail');
    res.json({ categories });
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new category
const createCategory = async (req, res) => {
  try {
    const { name, description, isActive, thumbnail } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Category name is required" });
    }

    // Check if name already exists
    const existing = await Category.findOne({ name });
    if (existing) {
      return res.status(400).json({ error: "Category already exists" });
    }

    const category = new Category({
      name,
      description,
      isActive,
      thumbnail
    });

    const savedCategory = await category.save();

    res.status(201).json({
      status: "success",
      data: savedCategory
    });
  } catch (err) {
    console.error("Error creating category:", err);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      details: err.message
    });
  }
};


// Edit a category by ID
const editCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const { name, description, isActive, thumbnail } = req.body;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    if (name) category.name = name;
    if (description) category.description = description;
    if (typeof isActive === 'boolean') category.isActive = isActive;
    if (thumbnail) category.thumbnail = thumbnail;

    const updatedCategory = await category.save();

    res.json({
      status: 'success',
      data: updatedCategory
    });
  } catch (err) {
    console.error('Error editing category:', err);
    res.status(500).json({
      error: 'Internal server error',
      details: err.message
    });
  }
};


// Delete a category by ID
const deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;

    const category = await Category.findByIdAndDelete(categoryId);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category permanently deleted" });
  } catch (err) {
    console.error("Error deleting category:", err);
    res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
};


module.exports = {
  getAllCategories,
  createCategory,
  editCategory,
  deleteCategory
};
