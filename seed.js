

const mongoose = require('mongoose');
const Profile = require('./models/Profile');
const Project = require('./models/Project');

mongoose.connect('mongodb://zahraabbas20245_db_user:createmyaccount@ac-y59mixl-shard-00-00.2egvbkd.mongodb.net:27017,ac-y59mixl-shard-00-01.2egvbkd.mongodb.net:27017,ac-y59mixl-shard-00-02.2egvbkd.mongodb.net:27017/?ssl=true&replicaSet=atlas-b0k2hm-shard-0&authSource=admin&appName=Cluster0')
  .then(async () => {
    console.log('Connected to MongoDB. Seeding data...');

    await Profile.deleteMany({});
    await Project.deleteMany({});

    await Profile.create({
      name: 'Zahra Abbas',
      role: 'BS-CS Student - Database & Data Analysis',
      location: '',
      about: "I'm a computer science student who enjoys working with databases, data analysis, and solving real problems with clean code.",
      skills: ['C++', 'OOP', 'SQL', 'Database Design', 'Python', 'Data Analysis'],
      email: 'zahaabbas20245@gmail.com',
      linkedin: 'https://www.linkedin.com/in/zahra-abbas-b4b23a326/',
      github: 'https://github.com/zahra-abbas'
    });

    await Project.insertMany([
      {
        title: 'Flight Seat Booking',
        description: 'An OOP-based C++ system for seat selection and cancellations.',
        image: 'https://rjdavx8ozyznxeyh.public.blob.vercel-storage.com/production/websites/generated-media/e4bda10f-3046-4cf6-9ee2-3ec4e7af5002-LE3jbU4HMEPzJSDR9Z6PavVo3r8EEU.png',
        tags: []
      },
      {
        title: 'Online Grocery Store',
        description: 'A C++ cart system for managing products, pricing, and orders.',
        image: 'https://rjdavx8ozyznxeyh.public.blob.vercel-storage.com/production/websites/generated-media/9979b944-394f-4a40-9582-edd439b92e87-C8CXGUylVtDjcNaneYNa1EFjw94j4v.png',
        tags: []
      },
      {
        title: 'A-Portal Attendance',
        description: 'C++ with data structures for tracking teacher attendance.',
        image: 'https://rjdavx8ozyznxeyh.public.blob.vercel-storage.com/production/websites/generated-media/5b61ff53-b982-40b2-9f4f-5b5126837bab-NWvoiy4QRpY1aqVHZ7HuAbzRcQs1A4.png',
        tags: []
      },
      {
        title: 'House Price Prediction',
        description: 'A regression model in Python that estimates property values.',
        image: 'https://rjdavx8ozyznxeyh.public.blob.vercel-storage.com/production/websites/generated-media/7222e5e7-ca9d-42fe-b4a0-9c2592157ab2-MIAGqJNMkhv5Eyrny0q3IZMAVXzRW3.png',
        tags: []
      },
      {
        title: 'Hyper-local Delivery',
        description: 'SQL Server database managing orders, drivers, and routes.',
        image: 'https://rjdavx8ozyznxeyh.public.blob.vercel-storage.com/production/websites/generated-media/ea3861d0-8ae2-47a6-8883-623b314eb511-POwGgoX9TNzNf9cEz35ad7cixywjTf.png',
        tags: []
      }
    ]);

    console.log('Done! Profile and 5 projects added to MongoDB.');
    mongoose.disconnect();
  })
  .catch(err => console.error('Could not connect to MongoDB:', err.message));