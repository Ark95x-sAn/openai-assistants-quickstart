# 🎯 Partisan Intelligence AI Agency

## Multi-Layered AI System for Partisan Analysis & Intelligence Gathering

### 🌉 Architecture Overview

```
┌─────────────┐    ┌──────────────────┐    ┌─────────────┐    ┌─────────────────┐
│  Terminal   │◄──►│   Local AI       │◄──►│   Cloud AI  │◄──►│ Global Website  │
│     PC      │    │    Agency        │    │ Integration │    │   (Next.js)     │
└─────────────┘    └──────────────────┘    └─────────────┘    └─────────────────┘
       │                     │                      │                    │
       └─────────────────────┴──────────────────────┴────────────────────┘
                                      │
                          ┌───────────▼───────────┐
                          │  Bridge Orchestrator  │
                          │  (Coordination Layer) │
                          └───────────────────────┘
```

## 🚀 One-Click Deployment

```bash
./deploy.sh
```

That's it! Your Partisan Intelligence AI Agency will be running on:
- 🌐 Web Interface: http://localhost:3000/examples/partisan-intelligence
- 🤖 Local AI Agency: http://localhost:8080
- ☁️ Cloud AI Integration: http://localhost:8081
- 🌉 Bridge Orchestrator: http://localhost:8082

## ⚡ Quick Start

### 1. Prerequisites

```bash
# Install Docker and Docker Compose
# macOS
brew install docker docker-compose

# Ubuntu/Debian
sudo apt-get update
sudo apt-get install docker.io docker-compose

# Verify installation
docker --version
docker-compose --version
```

### 2. Configure API Keys

```bash
# Copy and edit environment file
cp ../.env.example ../.env

# Edit with your API keys
nano ../.env
```

Add your API keys:
```env
OPENAI_API_KEY=sk-...
PERPLEXITY_API_KEY=pplx-...    # Optional
ANTHROPIC_API_KEY=sk-ant-...   # Optional
```

### 3. Deploy

```bash
# Make deploy script executable
chmod +x deploy.sh

# Deploy the system
./deploy.sh
```

### 4. Access

Open your browser to:
- **Web Interface**: http://localhost:3000/examples/partisan-intelligence
- **Terminal Interface**: See below

## 💻 Using Terminal PC Interface

```powershell
# Connect to Terminal PC
docker-compose exec terminal-pc pwsh

# Load partisan intelligence module
Import-Module ./omnikernel_terminal_bridge.ps1

# Example commands
Invoke-PartisanCommand -Command "analyze partisan perspectives on healthcare"
Invoke-BiasDetection -Content "Your content here"
Invoke-IntelligenceGathering -Query "voting patterns analysis"
```

## 🎯 What Can You Do?

### 1. **Partisan Analysis**
Analyze any topic from multiple political perspectives:
- Left-leaning perspectives
- Right-leaning perspectives
- Centrist viewpoints
- Libertarian angles

### 2. **Bias Detection**
Identify biases in:
- News articles
- Research papers
- Social media content
- Political speeches

### 3. **Intelligence Gathering**
Research and synthesize:
- Political trends
- Voting patterns
- Policy analysis
- Demographic shifts

### 4. **Multi-Layer Processing**
- **Local-First**: Privacy-preserving local processing
- **Cloud Augmentation**: Optional enhancement with cloud AI
- **Hybrid Intelligence**: Best of both worlds

## 📁 Project Structure

```
partisan-intelligence-agency/
├── terminal-pc/               # PowerShell CLI interface
│   └── omnikernel_terminal_bridge.ps1
├── local-ai-agency/           # Core AI processing
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── cloud-ai-integration/      # Multi-provider cloud AI
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── bridge-orchestration/      # Coordination layer
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml         # Service orchestration
├── deploy.sh                  # One-click deployment
└── stop.sh                    # Stop all services
```

## 🔧 Services

| Service | Port | Purpose |
|---------|------|---------|
| Next.js Web UI | 3000 | User interface |
| Local AI Agency | 8080 | Core intelligence |
| Cloud AI Integration | 8081 | Cloud augmentation |
| Bridge Orchestrator | 8082 | Service coordination |

## 🛠️ Commands

### Deployment
```bash
./deploy.sh              # Start all services
./stop.sh                # Stop all services
docker-compose ps        # Check service status
docker-compose logs -f   # View all logs
```

### Development
```bash
# View specific service logs
docker-compose logs -f local-ai-agency
docker-compose logs -f bridge-orchestrator

# Restart specific service
docker-compose restart local-ai-agency

# Rebuild after code changes
docker-compose build
docker-compose up -d
```

## 📊 Example Usage

### Web Interface

1. Navigate to http://localhost:3000/examples/partisan-intelligence
2. Choose a quick command or enter your own
3. Toggle "Use Cloud AI Augmentation" if desired
4. Click "Execute Command"
5. View multi-layered response with confidence scores

### API Usage

```javascript
// POST to /api/partisan/command
const response = await fetch('http://localhost:3000/api/partisan/command', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    command: {
      action: 'partisan_analysis',
      original_input: 'analyze perspectives on climate policy'
    },
    use_cloud: true,
    type: 'partisan_analysis'
  })
});

const data = await response.json();
console.log(data.content);
console.log('Confidence:', data.confidence);
console.log('Layers used:', data.layers_used);
```

### Terminal Usage

```powershell
# PowerShell commands
Invoke-PartisanAnalysis -Topic "economic policy"
Invoke-BiasDetection -Content "article text..."
Invoke-IntelligenceGathering -Query "demographic trends"
```

## 🔒 Privacy & Security

- **Local Processing**: Sensitive data stays on your machine
- **Privacy Filters**: PII removed before cloud queries
- **Anonymization**: User data hashed when needed
- **User Control**: Choose when to use cloud AI

## 🐛 Troubleshooting

### Services won't start
```bash
# Check Docker is running
docker info

# Check for port conflicts
lsof -i :3000,8080,8081,8082

# Restart Docker
sudo systemctl restart docker
```

### API connection issues
```bash
# Verify services are up
docker-compose ps

# Check service health
curl http://localhost:8080/health
curl http://localhost:8081/health
curl http://localhost:8082/health
```

### Cloud AI not working
```bash
# Verify API keys
docker-compose exec local-ai-agency env | grep API_KEY

# Check provider status
curl http://localhost:8081/api/providers
```

## 📚 Documentation

- [Full Documentation](../PARTISAN_INTELLIGENCE_README.md)
- [API Reference](../PARTISAN_INTELLIGENCE_README.md#-api-documentation)
- [Development Guide](../PARTISAN_INTELLIGENCE_README.md#-development)

## 🎓 Advanced Features

### Custom Agents

Add your own specialized AI agents to the Local AI Agency.

### Cloud Provider Selection

Configure which cloud AI providers to use based on query type.

### Performance Monitoring

Track system performance and optimize routing paths.

### Intelligence Stacking

Multi-layer processing with confidence-based routing.

## 🛑 Stopping the System

```bash
./stop.sh

# Or manually
docker-compose down

# Remove all data (including volumes)
docker-compose down -v
```

## 📝 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | OpenAI API key |
| `PERPLEXITY_API_KEY` | No | Perplexity AI API key |
| `ANTHROPIC_API_KEY` | No | Anthropic Claude API key |

## 🌟 Features

✅ Multi-perspective partisan analysis
✅ Bias detection and analysis
✅ Intelligence gathering and research
✅ Local-first privacy protection
✅ Optional cloud AI augmentation
✅ Real-time performance monitoring
✅ Terminal and web interfaces
✅ Docker-based deployment
✅ Multi-provider cloud integration
✅ Intelligent request routing

## 🤝 Contributing

This is an extension of the OpenAI Assistants Quickstart. Contributions welcome!

## 📄 License

Same as the OpenAI Assistants Quickstart project.

---

**Built for partisan intelligence analysis with privacy and ethics in mind** 🎯
