#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up development environment...\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from example...');
  const exampleEnvPath = path.join(process.cwd(), 'env.example');
  if (fs.existsSync(exampleEnvPath)) {
    fs.copyFileSync(exampleEnvPath, envPath);
    console.log('✅ .env file created. Please update DATABASE_URL and JWT_SECRET\n');
  } else {
    console.log('❌ env.example not found. Please create .env manually\n');
  }
}

try {
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  
  console.log('\n🔧 Generating Prisma client...');
  execSync('npm run db:generate', { stdio: 'inherit' });
  
  console.log('\n✅ Setup complete!');
  console.log('\n📋 Next steps:');
  console.log('1. Update your .env file with correct DATABASE_URL and JWT_SECRET');
  console.log('2. Make sure PostgreSQL is running');
  console.log('3. Run: npm run db:migrate');
  console.log('4. Run: npm run dev');
  
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}
