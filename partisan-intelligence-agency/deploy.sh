#!/bin/bash

echo "🚀 DEPLOYING PARTISAN INTELLIGENCE AI AGENCY"
echo "=============================================="
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose found"
echo ""

# Check for .env file
if [ ! -f "../.env" ]; then
    echo "⚠️  No .env file found. Creating from .env.example..."
    if [ -f "../.env.example" ]; then
        cp ../.env.example ../.env
        echo "📝 Created .env file. Please edit it with your API keys."
    else
        cat > ../.env << 'EOF'
# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# Perplexity API Key (optional)
PERPLEXITY_API_KEY=your_perplexity_api_key_here

# Anthropic API Key (optional)
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# OpenAI Assistant ID (optional)
OPENAI_ASSISTANT_ID=your_assistant_id_here
EOF
        echo "📝 Created new .env file. Please edit it with your API keys."
    fi
    echo ""
fi

# Load environment variables
if [ -f "../.env" ]; then
    export $(cat ../.env | grep -v '^#' | xargs)
    echo "✅ Environment variables loaded"
fi

echo ""
echo "🏗️  Building Docker images..."
docker-compose build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the error messages above."
    exit 1
fi

echo ""
echo "🚢 Starting services..."
docker-compose up -d

if [ $? -ne 0 ]; then
    echo "❌ Failed to start services. Please check the error messages above."
    exit 1
fi

echo ""
echo "⏳ Waiting for services to initialize..."
sleep 20

echo ""
echo "🔍 Checking service status..."
echo ""

# Check Local AI Agency
echo -n "Local AI Agency (Port 8080): "
if curl -f http://localhost:8080/health &> /dev/null; then
    echo "✅ Running"
else
    echo "⚠️  Not responding (may still be starting)"
fi

# Check Cloud AI Integration
echo -n "Cloud AI Integration (Port 8081): "
if curl -f http://localhost:8081/health &> /dev/null; then
    echo "✅ Running"
else
    echo "⚠️  Not responding (may still be starting)"
fi

# Check Bridge Orchestrator
echo -n "Bridge Orchestrator (Port 8082): "
if curl -f http://localhost:8082/health &> /dev/null; then
    echo "✅ Running"
else
    echo "⚠️  Not responding (may still be starting)"
fi

# Check Next.js Website
echo -n "Global Website (Port 3000): "
if curl -f http://localhost:3000 &> /dev/null; then
    echo "✅ Running"
else
    echo "⚠️  Not responding (may still be starting)"
fi

echo ""
echo "=============================================="
echo "✅ DEPLOYMENT COMPLETE!"
echo "=============================================="
echo ""
echo "🌐 Access your Partisan Intelligence AI Agency:"
echo "   📱 Web Interface: http://localhost:3000"
echo "   🤖 Local AI Agency: http://localhost:8080"
echo "   ☁️  Cloud AI Integration: http://localhost:8081"
echo "   🌉 Bridge Orchestrator: http://localhost:8082"
echo ""
echo "💻 Terminal PC Interface:"
echo "   Run: docker-compose exec terminal-pc pwsh"
echo "   Then: Import-Module ./omnikernel_terminal_bridge.ps1"
echo "   Use: Invoke-PartisanCommand -Command 'Your command here'"
echo ""
echo "📊 View logs:"
echo "   docker-compose logs -f [service-name]"
echo ""
echo "🛑 Stop services:"
echo "   docker-compose down"
echo ""
echo "🎉 Your Partisan Intelligence AI Agency is now running!"
echo ""
