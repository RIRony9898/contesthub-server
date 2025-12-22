import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

// Demo Data
const demoContests = [
  {
    name: "Logo Design Challenge",
    description: "Create a stunning logo for our innovative tech startup. The logo should represent innovation, creativity, and modern technology.",
    taskInstruction: "Design a professional logo using vector graphics. Include primary, secondary, and monochrome versions. Submit in PNG, SVG, and AI formats.",
    type: "Design",
    prizeMoney: 5000,
    price: 50,
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    image: "https://images.unsplash.com/photo-1626785774625-0b1c2c5b7c1e?w=800&h=400&fit=crop",
    participants: 127
  },
  {
    name: "Mobile App UI/UX Design",
    description: "Design a complete mobile app interface for a fitness tracking application. Focus on user experience and modern design trends.",
    taskInstruction: "Create wireframes, mockups, and interactive prototypes for a fitness app. Include user flows, onboarding screens, and main features.",
    type: "Design",
    prizeMoney: 8000,
    price: 75,
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
    participants: 89
  },
  {
    name: "Short Story Writing Contest",
    description: "Write a compelling short story on the theme of 'Digital Dreams'. Explore how technology shapes our aspirations and realities.",
    taskInstruction: "Write a short story between 2000-5000 words. Focus on character development, plot structure, and thematic depth. Submit in PDF or DOCX format.",
    type: "Writing",
    prizeMoney: 3000,
    price: 25,
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days from now
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop",
    participants: 203
  },
  {
    name: "Game Character Design",
    description: "Design unique characters for an upcoming RPG game. Create memorable heroes and villains with distinct personalities.",
    taskInstruction: "Design 3-5 game characters with full body illustrations, color palettes, and character descriptions. Include concept art and final designs.",
    type: "Design",
    prizeMoney: 6000,
    price: 60,
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&h=400&fit=crop",
    participants: 156
  },
  {
    name: "Photography Contest: Urban Life",
    description: "Capture the essence of urban life through your lens. Show the beauty, chaos, and humanity of city living.",
    taskInstruction: "Submit 5-10 high-resolution photos that tell a story about urban life. Include a brief description for each photo explaining your vision.",
    type: "Photography",
    prizeMoney: 4000,
    price: 30,
    deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=400&fit=crop",
    participants: 178
  },
  {
    name: "Video Game Level Design",
    description: "Design an innovative level for a platformer game. Create engaging gameplay mechanics and beautiful environments.",
    taskInstruction: "Design a complete game level including layout, obstacles, power-ups, and enemy placements. Provide detailed documentation and concept art.",
    type: "Gaming",
    prizeMoney: 7500,
    price: 80,
    deadline: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000), // 50 days from now
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=400&fit=crop",
    participants: 94
  },
  {
    name: "Poetry Collection: Nature's Voice",
    description: "Write a collection of poems that capture the beauty and power of nature. Explore themes of seasons, wildlife, and human connection to the earth.",
    taskInstruction: "Create a collection of 10-15 poems. Include various forms and styles. Submit with a brief introduction explaining your poetic approach.",
    type: "Writing",
    prizeMoney: 2500,
    price: 20,
    deadline: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000), // 35 days from now
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop",
    participants: 267
  },
  {
    name: "Brand Identity Package",
    description: "Create a complete brand identity for a sustainable fashion brand. Develop a cohesive visual language that communicates eco-consciousness.",
    taskInstruction: "Design logo, color palette, typography, packaging, and marketing materials. Include brand guidelines and usage examples.",
    type: "Design",
    prizeMoney: 9000,
    price: 90,
    deadline: new Date(Date.now() + 55 * 24 * 60 * 60 * 1000), // 55 days from now
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop",
    participants: 73
  },
  {
    name: "Animation Short Film",
    description: "Create a 2-3 minute animated short film on any theme. Showcase your storytelling and animation skills.",
    taskInstruction: "Produce a complete animated short film. Include storyboards, character designs, and final animation. Submit in MP4 format with production notes.",
    type: "Animation",
    prizeMoney: 10000,
    price: 100,
    deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=400&fit=crop",
    participants: 45
  },
  {
    name: "Mobile Game Concept",
    description: "Develop a complete concept for a mobile game. Include gameplay mechanics, monetization strategy, and market analysis.",
    taskInstruction: "Create a detailed game design document including concept, mechanics, art style, target audience, and monetization plan. Include mockups and prototypes if possible.",
    type: "Gaming",
    prizeMoney: 8500,
    price: 85,
    deadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000), // 40 days from now
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&h=400&fit=crop",
    participants: 112
  },
  {
    name: "Architectural Visualization",
    description: "Create stunning 3D visualizations of modern architectural designs. Bring buildings to life with realistic lighting and materials.",
    taskInstruction: "Produce high-quality 3D renders of architectural designs. Include exterior and interior views, different times of day, and detailed material studies.",
    type: "Design",
    prizeMoney: 7000,
    price: 70,
    deadline: new Date(Date.now() + 65 * 24 * 60 * 60 * 1000), // 65 days from now
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=400&fit=crop",
    participants: 68
  },
  {
    name: "Music Video Production",
    description: "Direct and produce a music video for an original song. Combine storytelling, cinematography, and creative editing.",
    taskInstruction: "Create a complete music video including concept, storyboard, filming, and editing. Submit the final video and behind-the-scenes documentation.",
    type: "Video",
    prizeMoney: 12000,
    price: 120,
    deadline: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000), // 75 days from now
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    participants: 38
  }
];

const demoUsers = [
  {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    password: "$2a$10$hashedpassword1", // This would be properly hashed in real implementation
    role: "creator",
    photoURL: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    password: "$2a$10$hashedpassword2",
    role: "creator",
    photoURL: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Mike Rodriguez",
    email: "mike.rodriguez@example.com",
    password: "$2a$10$hashedpassword3",
    role: "user",
    photoURL: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Emma Wilson",
    email: "emma.wilson@example.com",
    password: "$2a$10$hashedpassword4",
    role: "user",
    photoURL: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "David Kim",
    email: "david.kim@example.com",
    password: "$2a$10$hashedpassword5",
    role: "creator",
    photoURL: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Lisa Thompson",
    email: "lisa.thompson@example.com",
    password: "$2a$10$hashedpassword6",
    role: "admin",
    photoURL: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
  }
];

async function seedDatabase() {
  let client;

  try {
    console.log('🌱 Starting database seeding...');

    // Connect to MongoDB
    client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    console.log('✅ Connected to MongoDB Atlas');

    const db = client.db();

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await db.collection('contests').deleteMany({});
    await db.collection('users').deleteMany({});

    // Insert demo contests
    console.log('📝 Inserting demo contests...');
    const contestResult = await db.collection('contests').insertMany(demoContests);
    console.log(`✅ Inserted ${contestResult.insertedCount} contests`);

    // Insert demo users
    console.log('👥 Inserting demo users...');
    const userResult = await db.collection('users').insertMany(demoUsers);
    console.log(`✅ Inserted ${userResult.insertedCount} users`);

    // Add winners to some contests
    console.log('🏆 Adding winners to completed contests...');
    const completedContests = demoContests.filter(contest => new Date(contest.deadline) < new Date());
    for (const contest of completedContests.slice(0, 3)) { // Add winners to first 3 completed contests
      const randomWinner = demoUsers[Math.floor(Math.random() * demoUsers.length)];
      await db.collection('contests').updateOne(
        { name: contest.name },
        {
          $set: {
            winner: {
              name: randomWinner.name,
              photo: randomWinner.photoURL
            }
          }
        }
      );
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   • ${contestResult.insertedCount} contests created`);
    console.log(`   • ${userResult.insertedCount} users created`);
    console.log(`   • 3 contests marked as completed with winners`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('🔌 Database connection closed');
    }
  }
}

// Run the seeding function
seedDatabase();
