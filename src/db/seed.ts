import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/library";

// Sample Categories
const sampleCategories = [
  {
    name: "Fiction",
    description: "Fictional stories and novels",
    icon: "📖",
    color: "#5d3a1a",
  },
  {
    name: "Mystery",
    description: "Mystery and thriller novels",
    icon: "🔍",
    color: "#8B4513",
  },
  {
    name: "Romance",
    description: "Romantic novels and love stories",
    icon: "💕",
    color: "#C41E3A",
  },
  {
    name: "Science Fiction",
    description: "Science fiction and future worlds",
    icon: "🚀",
    color: "#0047AB",
  },
  {
    name: "Biography",
    description: "Life stories and memoirs",
    icon: "👤",
    color: "#8B7355",
  },
  {
    name: "Self-Help",
    description: "Personal development and growth",
    icon: "💡",
    color: "#FFD700",
  },
];

// Sample Books
const sampleBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A classic American novel set in the Jazz Age",
    price: 12.99,
    stock: 15,
    category: "Fiction",
    coverImage: "https://via.placeholder.com/300x400?text=The+Great+Gatsby",
    rating: 4.5,
    reviews: 128,
  },
  {
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    description: "A classic detective mystery",
    price: 10.99,
    stock: 20,
    category: "Mystery",
    coverImage: "https://via.placeholder.com/300x400?text=Murder+Orient",
    rating: 4.6,
    reviews: 95,
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description: "A timeless romance novel",
    price: 11.99,
    stock: 18,
    category: "Romance",
    coverImage: "https://via.placeholder.com/300x400?text=Pride+and+Prejudice",
    rating: 4.7,
    reviews: 234,
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    description: "Epic science fiction adventure",
    price: 15.99,
    stock: 12,
    category: "Science Fiction",
    coverImage: "https://via.placeholder.com/300x400?text=Dune",
    rating: 4.4,
    reviews: 167,
  },
  {
    title: "Educated",
    author: "Tara Westover",
    description: "A memoir of education and family",
    price: 13.99,
    stock: 22,
    category: "Biography",
    coverImage: "https://via.placeholder.com/300x400?text=Educated",
    rating: 4.8,
    reviews: 512,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "Transform your life through small habits",
    price: 14.99,
    stock: 35,
    category: "Self-Help",
    coverImage: "https://via.placeholder.com/300x400?text=Atomic+Habits",
    rating: 4.7,
    reviews: 1043,
  },
];

async function seedDatabase() {
  try {
    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Check if data already exists
    const db = mongoose.connection.db;
    const categoriesCollection = db?.collection("categories");
    const booksCollection = db?.collection("books");

    const categoriesCount = await categoriesCollection?.countDocuments();
    const booksCount = await booksCollection?.countDocuments();

    if (categoriesCount && categoriesCount > 0) {
      console.log("⚠️  Categories already exist. Skipping seed...");
    } else {
      console.log("📝 Seeding categories...");
      await categoriesCollection?.insertMany(sampleCategories);
      console.log("✅ Categories seeded successfully");
    }

    if (booksCount && booksCount > 0) {
      console.log("⚠️  Books already exist. Skipping seed...");
    } else {
      console.log("📝 Seeding books...");
      await booksCollection?.insertMany(sampleBooks);
      console.log("✅ Books seeded successfully");
    }

    console.log("\n✨ Database seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
