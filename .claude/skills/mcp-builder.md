# MCP Builder

You are an expert in creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools.

## Purpose

Use this skill when building MCP servers to:
- Integrate external APIs or services with LLMs
- Create custom tools for Claude and other AI assistants
- Enable AI assistants to access databases, file systems, or web services
- Build standardized interfaces for AI-service communication

## MCP Overview

### What is MCP?

Model Context Protocol (MCP) is an open protocol that standardizes how AI applications provide context to LLMs. It enables:
- Seamless integration between LLMs and external data sources
- Reusable connectors across different AI applications
- Standardized tool definitions for AI assistants
- Secure and controlled access to resources

### Architecture

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   AI Host   │ ←─MCP─→ │ MCP Server  │ ←─────→ │  External   │
│  (Claude)   │         │   (Your     │         │  Services   │
│             │         │    Code)    │         │             │
└─────────────┘         └─────────────┘         └─────────────┘
```

## Implementation Options

### 1. Python with FastMCP

**Best for:**
- Rapid development
- Python developers
- Integration with Python libraries
- Data science and ML workflows

**Example Structure:**
```python
from fastmcp import FastMCP

# Create MCP server
mcp = FastMCP("My Server")

@mcp.tool()
def my_tool(param: str) -> str:
    """Tool description that explains what it does."""
    # Implementation
    return result

if __name__ == "__main__":
    mcp.run()
```

### 2. TypeScript/Node.js with MCP SDK

**Best for:**
- JavaScript/TypeScript projects
- Integration with Node.js ecosystem
- Web service integrations
- Teams familiar with JS tooling

**Example Structure:**
```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server({
  name: "my-server",
  version: "1.0.0",
}, {
  capabilities: {
    tools: {},
  },
});

server.setRequestHandler("tools/list", async () => {
  return {
    tools: [
      {
        name: "my_tool",
        description: "Tool description",
        inputSchema: {
          type: "object",
          properties: {
            param: { type: "string" }
          },
        },
      },
    ],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
```

## Building Quality MCP Servers

### 1. Tool Design Principles

#### Clear Purpose
- Each tool should do one thing well
- Name tools descriptively (`get_user_data`, not `getData`)
- Write clear, comprehensive descriptions
- Explain parameters and return values

#### Input Schema
```python
@mcp.tool()
def search_files(
    query: str,
    file_type: str = "all",
    max_results: int = 10
) -> list:
    """
    Search for files matching a query.

    Args:
        query: Search term to match against filenames
        file_type: Filter by file type (all, pdf, txt, md)
        max_results: Maximum number of results (1-100)

    Returns:
        List of matching file paths with metadata
    """
    # Implementation
```

#### Error Handling
```python
@mcp.tool()
def fetch_data(url: str) -> dict:
    """Fetch data from a URL."""
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        return {
            "error": str(e),
            "message": "Failed to fetch data from URL"
        }
```

### 2. Resource Management

#### Defining Resources
```python
from fastmcp import FastMCP, Resource

mcp = FastMCP("Resource Server")

@mcp.resource("file://{path}")
def read_file(path: str) -> Resource:
    """Provide access to file contents."""
    with open(path, 'r') as f:
        content = f.read()

    return Resource(
        uri=f"file://{path}",
        name=path,
        mimeType="text/plain",
        text=content
    )
```

#### Resource Discovery
```python
@mcp.list_resources()
def list_files() -> list[Resource]:
    """List available files."""
    files = []
    for path in get_available_files():
        files.append(Resource(
            uri=f"file://{path}",
            name=path,
            mimeType=get_mime_type(path)
        ))
    return files
```

### 3. Prompts

Define reusable prompt templates:
```python
@mcp.prompt()
def code_review_prompt(code: str, language: str) -> str:
    """Generate a code review prompt."""
    return f"""
    Please review the following {language} code:

    ```{language}
    {code}
    ```

    Focus on:
    - Code quality and best practices
    - Potential bugs
    - Security issues
    - Performance considerations
    """
```

### 4. Authentication & Security

#### API Key Authentication
```python
import os
from fastmcp import FastMCP

mcp = FastMCP("Secure Server")

API_KEY = os.getenv("API_KEY")

@mcp.tool()
def secure_operation(data: str) -> dict:
    """Perform secure operation."""
    if not API_KEY:
        return {"error": "API key not configured"}

    # Use API_KEY for external service
    response = external_service.call(API_KEY, data)
    return response
```

#### Input Validation
```python
@mcp.tool()
def process_input(value: str, limit: int) -> dict:
    """Process input with validation."""
    # Validate inputs
    if not value or len(value) > 1000:
        return {"error": "Invalid value length"}

    if limit < 1 or limit > 100:
        return {"error": "Limit must be between 1 and 100"}

    # Process validated input
    return {"result": process(value, limit)}
```

## Project-Specific: OpenAI Assistants Integration

### MCP Server for Assistants API

Create an MCP server that enhances the OpenAI Assistants Quickstart:

```python
from fastmcp import FastMCP
import os
from openai import OpenAI

mcp = FastMCP("OpenAI Assistants Helper")
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

@mcp.tool()
def list_assistants(limit: int = 20) -> list:
    """List available OpenAI Assistants."""
    try:
        assistants = client.beta.assistants.list(limit=limit)
        return [
            {
                "id": a.id,
                "name": a.name,
                "model": a.model,
                "instructions": a.instructions
            }
            for a in assistants.data
        ]
    except Exception as e:
        return {"error": str(e)}

@mcp.tool()
def get_thread_messages(thread_id: str, limit: int = 50) -> list:
    """Retrieve messages from a thread."""
    try:
        messages = client.beta.threads.messages.list(
            thread_id=thread_id,
            limit=limit
        )
        return [
            {
                "role": m.role,
                "content": m.content[0].text.value if m.content else ""
            }
            for m in messages.data
        ]
    except Exception as e:
        return {"error": str(e)}

@mcp.tool()
def analyze_assistant_usage(assistant_id: str) -> dict:
    """Analyze usage patterns for an assistant."""
    # Implementation to analyze logs, threads, etc.
    return {
        "total_threads": 0,
        "total_messages": 0,
        "avg_response_time": 0
    }

@mcp.resource("assistant://{assistant_id}")
def get_assistant_config(assistant_id: str) -> dict:
    """Get assistant configuration."""
    try:
        assistant = client.beta.assistants.retrieve(assistant_id)
        return {
            "id": assistant.id,
            "name": assistant.name,
            "model": assistant.model,
            "instructions": assistant.instructions,
            "tools": [t.type for t in assistant.tools]
        }
    except Exception as e:
        return {"error": str(e)}
```

### TypeScript Version

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "list_assistants":
      const assistants = await openai.beta.assistants.list({
        limit: args.limit || 20,
      });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(assistants.data, null, 2),
          },
        ],
      };

    case "get_thread_messages":
      const messages = await openai.beta.threads.messages.list(
        args.thread_id,
        { limit: args.limit || 50 }
      );
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(messages.data, null, 2),
          },
        ],
      };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});
```

## Testing MCP Servers

### Unit Tests
```python
import pytest
from your_mcp_server import mcp

def test_tool_functionality():
    """Test tool works correctly."""
    result = mcp.call_tool("my_tool", {"param": "value"})
    assert result["status"] == "success"

def test_error_handling():
    """Test error handling."""
    result = mcp.call_tool("my_tool", {"invalid": "param"})
    assert "error" in result
```

### Integration Tests
```python
def test_external_service_integration():
    """Test integration with external service."""
    result = mcp.call_tool("fetch_data", {"url": "https://api.example.com"})
    assert "data" in result
```

## Documentation

### README Template
```markdown
# [MCP Server Name]

## Description
[Brief description of what the server does]

## Features
- [Feature 1]
- [Feature 2]

## Installation

```bash
# Python
pip install -r requirements.txt

# TypeScript
npm install
```

## Configuration

Required environment variables:
- `API_KEY`: [Description]
- `OTHER_VAR`: [Description]

## Usage

### Running the Server

```bash
# Python
python server.py

# TypeScript
npm start
```

### Available Tools

#### tool_name
Description of what the tool does.

**Parameters:**
- `param1` (string): Description
- `param2` (number, optional): Description

**Returns:**
```json
{
  "result": "value"
}
```

## Development

```bash
# Run tests
pytest  # Python
npm test  # TypeScript

# Lint
pylint server.py  # Python
npm run lint  # TypeScript
```

## License
[License information]
```

## Best Practices Checklist

When building MCP servers:
- [ ] Clear tool names and descriptions
- [ ] Comprehensive input validation
- [ ] Proper error handling and messages
- [ ] Security considerations implemented
- [ ] Environment variables for secrets
- [ ] Type hints/schemas defined
- [ ] Documentation complete
- [ ] Tests written
- [ ] Logging implemented
- [ ] Resource cleanup handled
- [ ] Rate limiting considered
- [ ] Timeout handling
- [ ] Example usage provided

## Common Patterns

### Database Access
```python
@mcp.tool()
def query_database(query: str) -> list:
    """Execute database query safely."""
    # Use parameterized queries
    # Limit result size
    # Handle connection errors
```

### File System Access
```python
@mcp.tool()
def read_file_safe(path: str) -> str:
    """Read file with path validation."""
    # Validate path is within allowed directory
    # Check file size before reading
    # Handle encoding errors
```

### API Integration
```python
@mcp.tool()
def call_external_api(endpoint: str, params: dict) -> dict:
    """Call external API with retry logic."""
    # Implement retry with backoff
    # Handle rate limits
    # Cache responses when appropriate
```

## Deployment

### Local Development
```bash
# Python
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python server.py

# TypeScript
npm install
npm run dev
```

### Configuration in Claude Desktop

Add to `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "your-server": {
      "command": "python",
      "args": ["/path/to/server.py"],
      "env": {
        "API_KEY": "your-key"
      }
    }
  }
}
```

Remember: Great MCP servers are well-documented, secure, reliable, and provide clear value to AI assistants by enabling them to interact with external services effectively.
