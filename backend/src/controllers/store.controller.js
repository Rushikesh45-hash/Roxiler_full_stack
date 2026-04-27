import { Store, Rating } from "../models/index.js";
import { Op, fn, col, literal } from "sequelize";

// USER: Get all stores (with avg rating + user's rating)
export const getAllStoresForUser = async (req, res) => {
  try {
    const { search = "" } = req.query;
    const userId = req.user.id;

    const stores = await Store.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } },
        ],
      },

      attributes: {
        include: [
          [fn("AVG", col("Ratings.rating")), "averageRating"],

          [
            literal(`(
              SELECT rating 
              FROM Ratings 
              WHERE Ratings.userId = ${userId} AND Ratings.storeId = Store.id
              LIMIT 1
            )`),
            "userSubmittedRating",
          ],
        ],
      },

      include: [
        {
          model: Rating,
          attributes: [],
        },
      ],

      group: ["Store.id"],
    });

    return res.status(200).json(stores);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// USER: Submit rating
export const submitRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 to 5" });
    }

    const existingRating = await Rating.findOne({
      where: { userId, storeId },
    });

    if (existingRating) {
      return res.status(400).json({
        message: "You already rated this store. Use update option.",
      });
    }

    const newRating = await Rating.create({
      userId,
      storeId,
      rating,
    });

    return res.status(201).json({
      message: "Rating submitted successfully",
      rating: newRating,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// USER: Update rating
export const updateRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 to 5" });
    }

    const existingRating = await Rating.findOne({
      where: { userId, storeId },
    });

    if (!existingRating) {
      return res.status(404).json({
        message: "No rating found. Submit rating first.",
      });
    }

    existingRating.rating = rating;
    await existingRating.save();

    return res.status(200).json({
      message: "Rating updated successfully",
      rating: existingRating,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};