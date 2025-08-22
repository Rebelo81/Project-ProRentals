const fs = require('fs');
const path = require('path');

const envExample = `
# Database
DATABASE_URL="postgresql://prorentals:prorentals123@localhost:5432/prorentals"

# API
API_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Auth
JWT_SECRET=your_super_secret_key_here_${Math.random().toString(36).substring(7)}
JWT_EXPIRES_IN=7d

# Add your keys later
ASAAS_API_KEY=
LALAMOVE_API_KEY=
`;

if (!fs.existsSync('.env')) {
  fs.writeFileSync('.env', envExample);
  console.log('✅ Arquivo .env criado!');
} else {
  console.log('ℹ️ Arquivo .env já existe');
}