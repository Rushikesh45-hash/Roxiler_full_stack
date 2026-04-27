import User from "./user.model.js";
import Store from "./store.model.js";
import Rating from "./rating.model.js";

// Store belongs to one Owner
User.hasOne(Store, { foreignKey: "ownerId" });
Store.belongsTo(User, { foreignKey: "ownerId", as: "owner" });

// Ratings relations
User.hasMany(Rating, { foreignKey: "userId" });
Rating.belongsTo(User, { foreignKey: "userId" });

Store.hasMany(Rating, { foreignKey: "storeId" });
Rating.belongsTo(Store, { foreignKey: "storeId" });

export { User, Store, Rating };