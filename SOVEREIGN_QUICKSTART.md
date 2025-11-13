# Sovereign Mission System - Quick Start Guide

## What You Just Built

Congratulations! You've created a **unified AI orchestration platform** that combines:

1. **Multi-Agent System** - Coordinates OpenAI, Anthropic, Ollama, and Perplexity
2. **Knowledge Management** - Vector search and intelligent memory
3. **Business Intelligence** - Analytics, forecasting, and decision support
4. **Workflow Automation** - Process orchestration and tool integration

## 5-Minute Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure API Keys

```bash
# Copy the environment template
cp .env.example .env

# Edit .env and add your API keys:
# - OPENAI_API_KEY (required)
# - ANTHROPIC_API_KEY (optional)
# - PERPLEXITY_API_KEY (optional)
```

### Step 3: Start the System

```bash
npm run dev
```

### Step 4: Access the Dashboard

Open your browser to:
```
http://localhost:3000/sovereign-dashboard
```

## First Steps

### 1. Check System Status

The dashboard shows real-time status of all four systems:
- Agent counts and performance
- Knowledge base size
- Intelligence metrics
- Workflow statistics

### 2. Try an Intelligent Query

In the "Overview" tab, enter a query like:
```
"What are the key trends in AI technology?"
```

The system will:
1. Search the knowledge base for context
2. Analyze with the intelligence engine
3. Route to the best AI agent
4. Return a comprehensive response

### 3. Explore Each System

**Multi-Agent Tab:**
- See all available AI agents
- View task execution stats
- Monitor agent performance

**Knowledge Tab:**
- Document storage metrics
- Memory statistics
- Tag indexes

**Intelligence Tab:**
- Analytics metrics
- Forecast accuracy
- Decision support cache

**Workflows Tab:**
- Workflow count and status
- Execution history
- Scheduled tasks

## API Usage

### Direct API Calls

```javascript
// Submit an agent task
fetch('/api/sovereign', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    type: 'agent',
    action: 'submit_task',
    payload: {
      type: 'analysis',
      payload: { prompt: 'Analyze market trends' },
      priority: 8
    }
  })
});

// Search knowledge base
fetch('/api/sovereign', {
  method: 'POST',
  body: JSON.stringify({
    type: 'knowledge',
    action: 'search',
    payload: { query: 'business strategy', limit: 5 }
  })
});

// Get forecast
fetch('/api/sovereign', {
  method: 'POST',
  body: JSON.stringify({
    type: 'intelligence',
    action: 'predict',
    payload: { metric: 'revenue', horizon: 12 }
  })
});

// Execute workflow
fetch('/api/sovereign', {
  method: 'POST',
  body: JSON.stringify({
    type: 'workflow',
    action: 'execute',
    payload: { workflowId: 'my-workflow', input: {} }
  })
});
```

### Intelligent Query (Recommended)

The intelligent query endpoint uses all systems together:

```javascript
fetch('/api/sovereign/query', {
  method: 'POST',
  body: JSON.stringify({
    query: 'Help me understand our competitive position',
    options: {
      useKnowledge: true,      // Search knowledge base
      useIntelligence: true,   // Add analytics insights
      useWorkflows: false,     // Don't trigger workflows
      agentType: 'analysis'    // Use analysis-capable agent
    }
  })
});
```

## System Capabilities

### Multi-Agent Features
- Automatic agent selection based on task type
- Load balancing across providers
- Fallback on failure
- Performance tracking

### Knowledge Management
- Semantic search with vector embeddings
- Conversation memory (short & long-term)
- Document tagging and organization
- Context enhancement for queries

### Business Intelligence
- Real-time analytics
- Multi-method forecasting
- Decision recommendations
- Risk assessment

### Workflow Automation
- Complex process orchestration
- Conditional logic and loops
- Custom function registry
- Scheduled execution

## Next Steps

### 1. Add Your Data

Store documents in the knowledge base:

```javascript
fetch('/api/sovereign', {
  method: 'POST',
  body: JSON.stringify({
    type: 'knowledge',
    action: 'store',
    payload: {
      document: {
        id: 'doc-1',
        content: 'Your important information here',
        metadata: { type: 'text', category: 'business' },
        tags: ['strategy', 'planning'],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    }
  })
});
```

### 2. Create Custom Workflows

```javascript
fetch('/api/sovereign', {
  method: 'POST',
  body: JSON.stringify({
    type: 'workflow',
    action: 'create',
    payload: {
      name: 'Daily Report',
      description: 'Generate and email daily analytics',
      steps: [
        {
          id: 'fetch-data',
          name: 'Fetch Data',
          type: 'action',
          config: { action: 'http_request', parameters: {...} },
          next: 'analyze'
        },
        {
          id: 'analyze',
          name: 'Analyze',
          type: 'function',
          config: { functionName: 'analyze_dataset' }
        }
      ]
    }
  })
});
```

### 3. Configure Additional Agents

Edit `app/sovereign/core/config.ts` to add more agents or modify capabilities.

### 4. Set Up Local AI (Optional)

Install Ollama for local processing:

```bash
# Install Ollama
curl https://ollama.ai/install.sh | sh

# Pull a model
ollama pull llama3

# Start Ollama (usually runs automatically)
ollama serve
```

### 5. Integrate External Tools

Register custom integrations in your code:

```typescript
import { workflowEngine } from '@/app/sovereign';

workflowEngine.registerIntegration({
  id: 'my-tool',
  name: 'My Tool',
  type: 'custom',
  config: { apiKey: process.env.MY_TOOL_API_KEY },
  enabled: true,
  functions: [...]
});
```

## Architecture Overview

```
┌─────────────────────────────────────────┐
│     Sovereign Mission System            │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────┐  ┌──────────────────┐  │
│  │ Multi-Agent│  │ Knowledge        │  │
│  │ Orchestrator│ │ Manager          │  │
│  │            │  │                  │  │
│  │ • GPT-4    │  │ • Vector Search  │  │
│  │ • Claude   │  │ • Memory         │  │
│  │ • Ollama   │  │ • Documents      │  │
│  │ • Perplexity│ │ • Context        │  │
│  └────────────┘  └──────────────────┘  │
│                                         │
│  ┌────────────┐  ┌──────────────────┐  │
│  │ Business   │  │ Workflow         │  │
│  │ Intelligence│ │ Engine           │  │
│  │            │  │                  │  │
│  │ • Analytics│  │ • Orchestration  │  │
│  │ • Forecasts│  │ • Functions      │  │
│  │ • Decisions│  │ • Integrations   │  │
│  │ • Risks    │  │ • Scheduling     │  │
│  └────────────┘  └──────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

## Troubleshooting

### Dashboard Not Loading
- Ensure dev server is running: `npm run dev`
- Check console for errors
- Verify port 3000 is not in use

### Agent Tasks Failing
- Check API keys in `.env`
- Verify provider endpoints are accessible
- Review rate limits for your API keys

### No Search Results
- Documents need embeddings (generated automatically)
- Try simpler queries first
- Check document storage in Knowledge tab

### Workflow Execution Hangs
- Check step configuration
- Verify function names exist
- Review timeout settings

## Pro Tips

1. **Use Intelligent Query** - It automatically leverages all systems
2. **Monitor Agent Performance** - Check the Multi-Agent tab regularly
3. **Tag Everything** - Use tags for better knowledge organization
4. **Cache Decisions** - Intelligence engine caches for performance
5. **Test Locally First** - Use Ollama for development before cloud APIs

## Support

- Full documentation: `SOVEREIGN_README.md`
- Repository issues: Create an issue on GitHub
- Examples: Check `/examples` directory (coming soon)

## What's Next?

The system is designed to grow with you:

- Add more AI providers
- Build custom workflows
- Integrate with your tools
- Scale to production

**You now have a unified AI orchestration platform. Start building!**

---

*Built with unified intelligence. Powered by sovereign capability.*
