/**
 * Sovereign Mission System - Core Configuration
 */

import { SystemConfig, AIProvider, AgentCapability } from './types';

export const SOVEREIGN_CONFIG: SystemConfig = {
  providers: {
    openai: {
      apiKey: process.env.OPENAI_API_KEY || '',
      model: process.env.OPENAI_MODEL || 'gpt-4o',
    },
    anthropic: {
      apiKey: process.env.ANTHROPIC_API_KEY || '',
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5-20250929',
    },
    ollama: {
      baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
      model: process.env.OLLAMA_MODEL || 'llama3',
    },
    perplexity: {
      apiKey: process.env.PERPLEXITY_API_KEY || '',
      model: process.env.PERPLEXITY_MODEL || 'llama-3.1-sonar-large-128k-online',
    },
  },
  vectorDb: {
    type: 'local', // Start with local, can upgrade to cloud
    config: {
      path: './data/vectors',
      dimension: 1536, // OpenAI embedding dimension
    },
  },
  features: {
    multiAgent: true,
    knowledge: true,
    intelligence: true,
    workflows: true,
  },
};

// Agent Definitions
export const AGENT_DEFINITIONS = [
  {
    id: 'gpt4-primary',
    name: 'GPT-4 Primary Agent',
    provider: AIProvider.OPENAI,
    model: 'gpt-4o',
    capabilities: [
      AgentCapability.TEXT_GENERATION,
      AgentCapability.CODE_GENERATION,
      AgentCapability.ANALYSIS,
      AgentCapability.REASONING,
      AgentCapability.FUNCTION_CALLING,
    ],
    status: 'active' as const,
    metadata: {
      description: 'Primary reasoning and generation agent',
      priority: 1,
    },
  },
  {
    id: 'claude-analyzer',
    name: 'Claude Analysis Agent',
    provider: AIProvider.ANTHROPIC,
    model: 'claude-sonnet-4-5-20250929',
    capabilities: [
      AgentCapability.ANALYSIS,
      AgentCapability.REASONING,
      AgentCapability.TEXT_GENERATION,
      AgentCapability.CODE_GENERATION,
    ],
    status: 'active' as const,
    metadata: {
      description: 'Deep analysis and complex reasoning',
      priority: 2,
    },
  },
  {
    id: 'perplexity-search',
    name: 'Perplexity Search Agent',
    provider: AIProvider.PERPLEXITY,
    model: 'llama-3.1-sonar-large-128k-online',
    capabilities: [
      AgentCapability.SEARCH,
      AgentCapability.TEXT_GENERATION,
      AgentCapability.ANALYSIS,
    ],
    status: 'active' as const,
    metadata: {
      description: 'Real-time web search and information retrieval',
      priority: 3,
    },
  },
  {
    id: 'ollama-local',
    name: 'Ollama Local Agent',
    provider: AIProvider.OLLAMA,
    model: 'llama3',
    capabilities: [
      AgentCapability.TEXT_GENERATION,
      AgentCapability.REASONING,
    ],
    status: 'active' as const,
    metadata: {
      description: 'Local processing for privacy-sensitive tasks',
      priority: 4,
    },
  },
];

// Workflow Function Categories
export const FUNCTION_CATEGORIES = [
  'data-processing',
  'analysis',
  'communication',
  'integration',
  'automation',
  'intelligence',
];

// System Constants
export const SYSTEM_CONSTANTS = {
  MAX_CONTEXT_LENGTH: 128000,
  MAX_AGENT_RETRIES: 3,
  VECTOR_SEARCH_LIMIT: 10,
  WORKFLOW_TIMEOUT: 300000, // 5 minutes
  CACHE_TTL: 3600, // 1 hour
  SESSION_TIMEOUT: 86400000, // 24 hours
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_QUANTUM_COMPUTING: false, // Future capability
  ENABLE_NEURAL_FORECASTING: true,
  ENABLE_AUTO_SCALING: true,
  ENABLE_BLOCKCHAIN_LOGGING: false,
  ENABLE_MULTI_MODAL: true,
  ENABLE_REAL_TIME_COLLABORATION: true,
};

export default SOVEREIGN_CONFIG;
