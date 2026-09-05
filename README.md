There are three roles in the system: System Administrator, Normal User, and Store Owner. A single login system is used for all roles, and after login, the user is redirected to their respective dashboard or page based on their role.

The System Administrator is responsible for managing the platform. Admin can create new users (admin, normal user, or store owner), create stores, and view platform statistics like total users, total stores, and total ratings. Admin can also view lists of all users and stores with search, filter, and sorting functionality.

The Normal User can register and login into the system. After login, the user can view all stores, search stores by name or address, and submit ratings. If a rating is already submitted, the user can update it. Store listings show the store’s average rating and the user’s own submitted rating.

The Store Owner can login and access a dashboard where they can view their store details, the average rating of their store, and a list of users who submitted ratings for their store.

The project uses JWT authentication for secure access and role-based authorization middleware to restrict routes depending on the user role. Passwords are securely stored using bcrypt hashing.

This is the Roxiler Assignment
