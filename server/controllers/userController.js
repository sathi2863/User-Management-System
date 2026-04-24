const User = require("../models/userModel");

// Get status
exports.getStats = async (req, res) => {
  try {
    const total = await User.countDocuments();

   const active = await User.countDocuments({ status: "Active" });
const inactive = await User.countDocuments({ status: "Inactive" });


    res.json({ total, active, inactive });

  } catch (error) {
    res.status(500).json({
      message: "Error fetch statistics",
      error: error.message,
    });
  }
};

//search users
exports.searchUsers = async (req, res) => {
  try {
    const query = req.query.search || "";

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const searchQuery = query
      ? {
          $or: [
            { name: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } },
            { phone: { $regex: query, $options: "i" } },
            { status: { $regex: query, $options: "i" } },
          ],
        }
      : {};

    const users = await User.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments(searchQuery);

    res.json({
      users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};


//Get all user
exports.getAllUsers = async (req, res) => {
  try {
    const search = req.query.search || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments(filter);

    res.json({
      users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};


// Get Single user
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "user not found" });
    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching statistics", error: error.message });
  }
};

// Create user
exports.createUser = async (req, res) => {
  try {
    console.log("🔥 CREATE USER HIT:", req.body); 

    const { name, email, phone, status } = req.body;

    if (!name || !email || !phone)
      return res
        .status(400)
        .json({ message: "Name, email or phone are required" });

    const existingUser = await User.findOne({ email });

    if (existingUser)
      return res.status(400).json({ message: "email already exist" });

    const user = new User({
  name,
  email,
  phone,
  status: (status || "Active").charAt(0).toUpperCase() +
        (status || "Active").slice(1).toLowerCase(),
});

    await user.save();

    return res.status(201).json(user);

  } catch (error) {
    console.log("❌ CREATE USER ERROR:", error); 
    res.status(500).json({
      message: "Error create a User",
      error: error.message,
    });
  }
};

// update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, phone, status } = req.body;

    if (email) {
     const exists = await User.findOne({ email, _id: { $ne: req.params.id } });

      if (exists) {
  return res.status(400).json({ message: "Email already exists" });
}

    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, status },
      { new: true, runValidators: true },
    );

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating user", error: error.message });
  }
};

//delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) return res.status(404).json({ message: "user not found" });
    res.json({ message: "user deleted successfully", success: true });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting user", error: error.message });
  }
};
