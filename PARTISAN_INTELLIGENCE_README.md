# 🎯 Partisan Intelligence AI Agency

A sophisticated multi-layered AI system for partisan analysis, bias detection, and intelligence gathering with privacy-first architecture.

## 🏗️ Architecture

```
Terminal PC ↔ Local AI Agency ↔ Cloud AI ↔ Global Website
```

### System Components

1. **🖥️ Terminal PC Interface** - PowerShell CLI for system interaction
2. **🤖 Local AI Agency** - Core intelligence processing with privacy-first approach
3. **☁️ Cloud AI Integration** - Multi-provider cloud augmentation (OpenAI, Perplexity, Anthropic)
4. **🌐 Global Website Interface** - Next.js web-based user interface
5. **🌉 Bridge Orchestrator** - Intelligent routing and coordination layer

## ✨ Features

### Core Capabilities

- **Partisan Analysis**: Analyze topics from multiple political perspectives (left, right, center, libertarian)
- **Bias Detection**: Identify cognitive and political biases in content
- **Intelligence Gathering**: Research and synthesize information from multiple sources
- **Multi-Layer Processing**: Local-first with optional cloud augmentation
- **Privacy-Preserving**: Sensitive data processed locally, with sanitization for cloud queries

### Technical Features

- **Hybrid Intelligence**: Best of local and cloud AI
- **Intelligent Routing**: Automatic selection of optimal processing layers
- **Performance Monitoring**: Real-time tracking of system performance
- **Security Enforcement**: Privacy filters and validation
- **Fault Tolerance**: Graceful degradation when services unavailable

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Deployment

1. **Navigate to the agency directory:**
   ```bash
   cd partisan-intelligence-agency
   ```

2. **Set up environment variables:**
   ```bash
   # Edit .env in the root directory
   OPENAI_API_KEY=your_openai_key_here
   PERPLEXITY_API_KEY=your_perplexity_key_here  # Optional
   ANTHROPIC_API_KEY=your_anthropic_key_here    # Optional
   ```

3. **Deploy with one command:**
   ```bash
   ./deploy.sh
   ```

4. **Access the system:**
   - Web Interface: http://localhost:3000/examples/partisan-intelligence
   - Local AI Agency API: http://localhost:8080
   - Cloud AI Integration API: http://localhost:8081
   - Bridge Orchestrator API: http://localhost:8082

### Using the Terminal PC Interface

```powershell
# Connect to Terminal PC container
docker-compose exec terminal-pc pwsh

# Load the bridge module
Import-Module ./omnikernel_terminal_bridge.ps1

# Run commands
Invoke-PartisanCommand -Command "analyze partisan perspectives on healthcare"
Invoke-BiasDetection -Content "news article text here"
Invoke-IntelligenceGathering -Query "voting patterns in 2024 election"
```

## 📚 API Documentation

### Bridge Orchestrator API

**Base URL:** `http://localhost:8082`

#### POST /api/bridge/request

Process a command through the intelligence layers.

**Request:**
```json
{
  "command": {
    "action": "partisan_analysis",
    "original_input": "analyze partisan perspectives on climate change"
  },
  "use_cloud": true,
  "type": "research",
  "timestamp": "2024-11-19T00:00:00.000Z",
  "source": "web_interface"
}
```

**Response:**
```json
{
  "content": "Synthesized intelligence response...",
  "confidence": 0.92,
  "layers_used": ["local_ai_agency", "cloud_ai_integration"],
  "layer_contributions": {},
  "timestamp": "2024-11-19T00:00:00.000Z",
  "status": "success"
}
```

#### GET /api/bridge/status

Get bridge status and performance metrics.

**Response:**
```json
{
  "status": "active",
  "layers": ["local_ai_agency", "cloud_ai_integration", "global_website"],
  "performance": {
    "total_requests": 100,
    "successful_requests": 95,
    "average_response_time": 1.5
  }
}
```

### Local AI Agency API

**Base URL:** `http://localhost:8080`

#### POST /api/command

Process a command locally.

#### POST /api/partisan/analyze

Dedicated endpoint for partisan analysis.

#### POST /api/bias/detect

Dedicated endpoint for bias detection.

#### POST /api/intelligence/gather

Dedicated endpoint for intelligence gathering.

### Cloud AI Integration API

**Base URL:** `http://localhost:8081`

#### POST /api/query

Query cloud AI providers with privacy filtering.

#### GET /api/providers

List available and enabled cloud providers.

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `PERPLEXITY_API_KEY` | Perplexity AI API key | No |
| `ANTHROPIC_API_KEY` | Anthropic Claude API key | No |
| `OPENAI_ASSISTANT_ID` | OpenAI Assistant ID | No |
| `BRIDGE_ORCHESTRATOR_URL` | Bridge URL for Next.js | No |
| `LOCAL_AI_AGENCY_URL` | Local AI URL for Next.js | No |

### Service Ports

| Service | Port | Protocol |
|---------|------|----------|
| Next.js Web Interface | 3000 | HTTP |
| Local AI Agency | 8080 | HTTP |
| Cloud AI Integration | 8081 | HTTP |
| Bridge Orchestrator | 8082 | HTTP |

## 🎓 Use Cases

### 1. Partisan Perspective Analysis

Analyze any topic from multiple political viewpoints:

```javascript
// Web Interface
fetch('/api/partisan/command', {
  method: 'POST',
  body: JSON.stringify({
    command: {
      action: 'partisan_analysis',
      original_input: 'analyze partisan perspectives on universal basic income'
    },
    type: 'partisan_analysis'
  })
})
```

### 2. Bias Detection

Identify biases in news articles, research papers, or any text:

```powershell
# PowerShell
Invoke-BiasDetection -Content "Article text here..."
```

### 3. Intelligence Gathering

Research complex topics with multi-source synthesis:

```javascript
// Web Interface with cloud augmentation
fetch('/api/partisan/command', {
  method: 'POST',
  body: JSON.stringify({
    command: {
      action: 'research',
      original_input: 'gather intelligence on demographic shifts in battleground states'
    },
    use_cloud: true,
    type: 'research'
  })
})
```

## 🔒 Privacy & Security

### Privacy Features

1. **Local-First Processing**: Sensitive data processed locally by default
2. **Privacy Filtering**: Automatic removal of PII before cloud queries
3. **Data Anonymization**: Hash-based anonymization for user data
4. **Selective Cloud Use**: User control over when to use cloud AI

### Security Measures

1. **Input Validation**: Malicious pattern detection
2. **Secure Communication**: Encrypted service-to-service communication
3. **Access Control**: Role-based access (configurable)
4. **Audit Logging**: Track all requests and responses

## 📊 Monitoring

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f local-ai-agency
docker-compose logs -f bridge-orchestrator
```

### Performance Metrics

Access metrics at:
- Bridge Status: http://localhost:8082/api/bridge/status
- Request History: http://localhost:8082/api/bridge/history?limit=50

## 🛠️ Development

### Running Locally (Without Docker)

1. **Start Local AI Agency:**
   ```bash
   cd partisan-intelligence-agency/local-ai-agency
   pip install -r requirements.txt
   python app.py
   ```

2. **Start Cloud AI Integration:**
   ```bash
   cd partisan-intelligence-agency/cloud-ai-integration
   pip install -r requirements.txt
   python app.py
   ```

3. **Start Bridge Orchestrator:**
   ```bash
   cd partisan-intelligence-agency/bridge-orchestration
   pip install -r requirements.txt
   python app.py
   ```

4. **Start Next.js:**
   ```bash
   npm install
   npm run dev
   ```

### Adding New Agents

To add a new specialized agent to the Local AI Agency:

1. Create agent class in `local-ai-agency/app.py`:
   ```python
   class CustomAgent:
       def process(self, command_data: Dict[str, Any]) -> Dict[str, Any]:
           # Your agent logic here
           return {
               "type": "text",
               "content": "Agent response",
               "confidence": 0.9
           }
   ```

2. Register in `initialize_agents()`:
   ```python
   def initialize_agents(self):
       return {
           # ... existing agents
           "custom": CustomAgent()
       }
   ```

3. Add routing logic in `route_command()`.

## 🐛 Troubleshooting

### Services Not Starting

```bash
# Check Docker status
docker-compose ps

# View detailed logs
docker-compose logs [service-name]

# Restart specific service
docker-compose restart [service-name]
```

### API Connection Issues

1. Verify services are running: `docker-compose ps`
2. Check network connectivity: `docker network ls`
3. Verify environment variables: `docker-compose config`

### Cloud AI Not Working

1. Verify API keys in `.env`
2. Check provider status: http://localhost:8081/api/providers
3. Review logs: `docker-compose logs cloud-ai-integration`

## 🛑 Stopping the System

```bash
cd partisan-intelligence-agency
./stop.sh

# Or manually
docker-compose down

# Remove volumes (data will be lost)
docker-compose down -v
```

## 📝 License

Same as the OpenAI Assistants Quickstart project.

## 🙏 Acknowledgments

Built on top of the OpenAI Assistants API Quickstart template.

## 🔗 Related Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [Perplexity AI](https://docs.perplexity.ai/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Flask Documentation](https://flask.palletsprojects.com/)

---

**Made with 🎯 for partisan intelligence analysis and bias detection**
