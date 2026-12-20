import { users } from "../dummyData/data.js";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Transaction from "../models/transaction.model.js";

const userResolver = {
  
  Mutation: {

    signUp: async (_parent, { input }, context) => {
      try {
        const { username, name, password, gender } = input;

        if (!username || !name || !password || !gender) {
          throw new Error("All fields are required");
        }

        const existingUser = await User.findOne({ username });
        if (existingUser) {
          throw new Error("User already exists");
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // https://api.dicebear.com/
        const boyProfilePic = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}&clothing=shirtCrewNeck,hoodie,collarAndSweater&top=shortFlat,shortCurly,shortRound,dreads01,shortWaved`;
        const girlProfilePic = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}&top=longButNotTooLong,straight01,straight02,curly,bun,miaWallace`;

        const newUser = new User({
          username,
          name,
          password: hashedPassword,
          gender,
          profilePicture: gender === "male" ? boyProfilePic : girlProfilePic,
        });

        await newUser.save();
        await context.login(newUser);
        return newUser;

      } catch (err) {
        console.error("Error in signUp:", err);
        throw new Error(err.message || "Internal server error");
      }
    },

    login: async (_parent, { input }, context) => {
      try {
        const { username, password } = input;
        if (!username || !password) {
          throw new Error("All fields are required");
        }

        const { user } = await context.authenticate("graphql-local", {
          username,
          password,
        });

        await context.login(user);
        return user;
      } catch (err) {
        console.error("Error in login:", err);
        throw new Error(err.message || "Internal server error");
      }
    },

    logout: async (_parent, _args, context) => {
      try {
        await context.logout();
        const { req, res } = context;

        await new Promise((resolve, reject) => {
          req.session.destroy((err) => {
            if (err) reject(err);
            resolve();
          });
        });

        res.clearCookie("connect.sid");

        return { message: "Logged out successfully" };
      } catch (err) {
        console.error("Error in logout:", err);
        throw new Error(err.message || "Internal server error");
      }
    },
  },

  Query: {
    authUser: async (_parent, _args, context) => {
      try {
        const user = await context.getUser();
        return user;
      } catch (err) {
        console.error("Error in authUser:", err);
        throw new Error("Internal server error");
      }
    },

    user: async (_parent, { userId }) => {
      try {
        const user = await User.findById(userId);
        return user;
      } catch (err) {
        console.error("Error in user query:", err);
        throw new Error(err.message || "Error getting user");
      }
    },

  },

  User: {
    transactions: async (parent) => {
      try {
        const transactions = await Transaction.find({ userId: parent._id });
        return transactions;
      } catch (err) {
        console.log("Error in user.transactions resolver:", err);
        throw new Error(err.message || "Internal server error");
      }
    },
  },
};

export default userResolver;