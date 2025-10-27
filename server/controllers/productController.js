import Product from '../models/Product.js';
import PriceHistory from '../models/PriceHistory.js';
import { 
  generatePriceSuggestion,
  isPriceWithinThreshold
} from '../utils/priceUtils.js';

export const getProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort, page = 1, limit = 20 } = req.query;
    
    const filter = {};
    if (search) filter.$text = { $search: search };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = minPrice;
      if (maxPrice) filter.price.$lte = maxPrice;
    }

    const products = await Product.find(filter)
      .sort(sort || '-createdAt')
      .limit(limit)
      .skip((page - 1) * limit)
      .populate('seller', 'name phone');

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = new Product({
      ...req.body,
      seller: req.user.id
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: 'Product creation failed' });
  }
};

export const getProductDetails = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'name rating')
      .populate('negotiations');

    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    // Increment views
    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const updateProductPrice = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    if (product.seller.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const newPrice = req.body.price;
    if (!isPriceWithinThreshold(product.price, newPrice)) {
      return res.status(400).json({ error: 'Price change too significant' });
    }

    // Create price history
    await PriceHistory.create({
      product: product._id,
      price: product.price,
      changedBy: req.user.id
    });

    product.price = newPrice;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update price' });
  }
};