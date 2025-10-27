import Rating from '../models/Rating.js';
import User from '../models/User.js';



export const createRating = async (req, res) => {
  try {
    const { ratedUser, product, score, comment } = req.body;

    if (ratedUser === req.user.id) {
      return res.status(400).json({ error: 'Cannot rate yourself' });
    }

    const existingRating = await Rating.findOne({
      rater: req.user.id,
      ratedUser,
      product
    });

    if (existingRating) {
      return res.status(400).json({ error: 'Already rated this user' });
    }

    const rating = new Rating({
      ratedUser,
      rater: req.user.id,
      product,
      score,
      comment
    });

    await rating.save();
    res.status(201).json(rating);
  } catch (error) {
    res.status(400).json({ error: 'Rating creation failed' });
  }
};

export const getRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ ratedUser: req.params.userId })
      .populate('rater', 'name')
      .populate('product', 'title');

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
};

export const updateRating = async (req, res) => {
  try {
    const rating = await Rating.findOneAndUpdate(
      { _id: req.params.id, rater: req.user.id },
      { score: req.body.score, comment: req.body.comment },
      { new: true }
    );

    if (!rating) return res.status(404).json({ error: 'Rating not found' });
    res.json(rating);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update rating' });
  }
};