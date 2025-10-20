// Backend/seedQuizzes.js
import mongoose from 'mongoose';
import Quiz from '../models/quizModel.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleQuizzes = [
  {
    courseName: "JavaScript Fundamentals",
    questions: [
      {
        question: "What is the result of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "Error"],
        correctAnswer: "22"
      },
      {
        question: "Which method adds new elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: "push()"
      }
    ]
  },
  {
    courseName: "React Basics",
    questions: [
      {
        question: "What is the correct command to create a new React app?",
        options: [
          "npm create-react-app",
          "npx create-react-app",
          "npm install react",
          "npm start"
        ],
        correctAnswer: "npx create-react-app"
      },
      {
        question: "In React, props are ______.",
        options: [
          "Mutable",
          "Immutable",
          "Asynchronous",
          "Synchronous"
        ],
        correctAnswer: "Immutable"
      }
    ]
  },
  {
    courseName: "Node.js Essentials",
    questions: [
      {
        question: "What is the default port for an Express.js server?",
        options: ["3000", "8080", "5000", "80"],
        correctAnswer: "3000"
      },
      {
        question: "Which module is used to handle file system operations in Node.js?",
        options: ["http", "fs", "path", "util"],
        correctAnswer: "fs"
      },
      {
        question: "What does the 'require()' function do in Node.js?",
        options: [
          "Imports a module",
          "Exports a module",
          "Runs a function",
          "None of the above"
        ],
        correctAnswer: "Imports a module"
      }
    ]
  },
  {
    courseName: "MongoDB Basics",
    questions: [
      {
        question: "Which command is used to show all databases in MongoDB?",
        options: ["show dbs", "show databases", "db.showDatabases()", "All of the above"],
        correctAnswer: "show dbs"
      },
      {
        question: "Which operator is used to update a document in MongoDB?",
        options: ["$set", "$update", "$modify", "$change"],
        correctAnswer: "$set"
      }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/fsdquiz');
    console.log('Connected to MongoDB');
    
    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log('Cleared existing quizzes');
    
    // Insert sample quizzes
    const createdQuizzes = await Quiz.insertMany(sampleQuizzes);
    console.log(`Seeded ${createdQuizzes.length} quizzes`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();