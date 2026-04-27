import { Store, Rating, User } from "../models/index.js";
import { fn, col } from "sequelize";

// OWNER: Dashboard
export const getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Find store belonging to this owner
    const store = await Store.findOne({
      where: { ownerId },
    });

    if (!store) {
      return res.status(404).json({ message: "Store not found for this owner" });
    }

    // Calculate average rating
    const avgRatingResult = await Rating.findOne({
      where: { storeId: store.id },
      attributes: [[fn("AVG", col("rating")), "averageRating"]],
    });

    const averageRating = avgRatingResult?.dataValues?.averageRating || 0;

    // Get list of users who rated
    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [
        {
          model: User,
          attributes: ["id", "name", "email", "address"],
        },
      ],
      attributes: ["id", "rating", "createdAt"],
    });

    return res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
      },
      averageRating: Number(averageRating).toFixed(2),
      ratings,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};