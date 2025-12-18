import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

//! 1. Connection Code 
//? Next.js development mein baar baar restart hota hai.
//? Agar hum har baar naya connection banayenge to database slow ho jayega.
//? Isliye hum connection ko "cache" (save) kar lete hain 'global' variable mein.

if (!global.mongoose) {
  global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  // 1. Establish connection if not exists
  if (!global.mongoose.conn) {
    if (!global.mongoose.promise) {
      global.mongoose.promise = mongoose.connect(MONGODB_URI);
    }
    global.mongoose.conn = await global.mongoose.promise;
  }

  //! 2. Always ensure the test user exists (fixes hot reload issue)
  await createTestUser();
  
  return global.mongoose.conn;
}

//! 3. Define our Data Models (Tables)
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({
  email: String,
  password: String,
}));

const Task = mongoose.models.Task || mongoose.model('Task', new mongoose.Schema({
  title: String,
  userId: String,
  isCompleted: Boolean,
  createdAt: { type: Date, default: Date.now }
}));

//! Helper to create a test user
async function createTestUser() {
  const email = 'abhay@example.com';
  const existingUser = await User.findOne({ email });
  
  if (!existingUser) {
    console.log("Creating test user: " + email);
    await User.create({ email, password: 'pass123' });
  }
}

//! 4. Simple Functions to use in our API

export const db = {
  
  //? Find a user by email
  getUserByEmail: async (email) => {
    await connectDB();
    const user = await User.findOne({ email });
    if (!user) return null;
    
    //? Convert to simple object with 'id'
    return {
      id: user._id.toString(),
      email: user.email,
      password: user.password
    };
  },

  //? Create a new task
  createTask: async (title, userId) => {
    await connectDB();
    const task = await Task.create({
      title,
      userId,
      isCompleted: false
    });

    return {
      id: task._id.toString(),
      title: task.title,
      isCompleted: task.isCompleted
    };
  },

  //? Get all tasks for a specific user
  getTasksByUserId: async (userId) => {
    await connectDB();
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 }); //? Newest first
    
    return tasks.map(task => ({
      id: task._id.toString(),
      title: task.title,
      isCompleted: task.isCompleted
    }));
  },

  //? Update a task (like marking it complete)
  updateTask: async (id, userId, updates) => {
    await connectDB();

    const task = await Task.findOneAndUpdate(
      { _id: id, userId },
      updates,
      { new: true }
    );

    if (!task) return null;

    return {
      id: task._id.toString(),
      title: task.title,
      isCompleted: task.isCompleted
    };
  }
};
