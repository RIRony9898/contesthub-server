const CreateUserRole = async (email, name, role, db) => {
  try {
    // Check if the user already exists
    const existingUser = await db
      .collection("user_roles")
      .findOne({ email: email });
    if (existingUser) {
      console.log("exuser", existingUser);
      // Update the existing user role if role is provided and different
      if (role && role !== existingUser.role) {
        await db
          .collection("user_roles")
          .updateOne({ email: email }, { $set: { role: role } });
        return {
          ok: true,
          status: 200,
          message: "User role updated successfully",
          user: { ...existingUser, role: role },
        };
      }
      return {
        ok: true,
        status: 200,
        message: "User role retrieved successfully",
        user: existingUser,
      };
    }

    // Check if this is the first user or if admin role is requested and no admin exists
    const userCount = await db.collection("user_roles").countDocuments();
    let assignedRole = role || "user";

    if (userCount === 0) {
      assignedRole = "admin";
    } else if (role === "admin") {
      // Check if an admin already exists
      const existingAdmin = await db
        .collection("user_roles")
        .findOne({ role: "admin" });
      if (!existingAdmin) {
        assignedRole = "admin";
      } else {
        assignedRole = "user"; // Fallback to user if admin already exists
      }
    }

    // Create new user role
    const userRole = {
      email: email,
      name: name,
      role: assignedRole,
      createdAt: new Date(),
    };

    const result = await db.collection("user_roles").insertOne(userRole);
    console.log("user", result);
    return {
      ok: true,
      status: 201,
      message: "User role created successfully",
      user: { ...result, role: assignedRole },
    };
  } catch (error) {
    return { ok: false, status: 500, message: "Failed to create user role" };
  }
};

export default CreateUserRole;
