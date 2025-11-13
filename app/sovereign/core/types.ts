/**
 * Sovereign Mission System - Core Type Definitions
 * Unified system integrating Multi-Agent, Knowledge, Intelligence, and Workflow capabilities
 */

// ============================================
// MULTI-AGENT ORCHESTRATION TYPES (Option A)
// ============================================

export enum AIProvider {
  OPENAI = 'openai',
  ANTHROPIC = 'anthropic',
  OLLAMA = 'ollama',
  PERPLEXITY = 'perplexity',
  GROK = 'grok',
}

export interface Agent {
  id: string;
  name: string;
  provider: AIProvider;
  model: string;
  capabilities: AgentCapability[];
  status: 'active' | 'idle' | 'error';
  metadata?: Record<string, any>;
}

export enum AgentCapability {
  TEXT_GENERATION = 'text_generation',
  CODE_GENERATION = 'code_generation',
  ANALYSIS = 'analysis',
  SEARCH = 'search',
  REASONING = 'reasoning',
  CREATIVE = 'creative',
  FUNCTION_CALLING = 'function_calling',
}

export interface AgentTask {
  id: string;
  type: string;
  priority: number;
  payload: any;
  assignedAgent?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: any;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface OrchestratorConfig {
  agents: Agent[];
  routingStrategy: 'round-robin' | 'capability-based' | 'load-balanced' | 'intelligent';
  fallbackEnabled: boolean;
  maxRetries: number;
}

// ============================================
// KNOWLEDGE MANAGEMENT TYPES (Option B)
// ============================================

export interface KnowledgeDocument {
  id: string;
  content: string;
  metadata: DocumentMetadata;
  embedding?: number[];
  vectorId?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentMetadata {
  title?: string;
  source?: string;
  author?: string;
  type: 'text' | 'code' | 'data' | 'image' | 'pdf' | 'json';
  category?: string;
  confidence?: number;
}

export interface VectorSearchResult {
  document: KnowledgeDocument;
  score: number;
  relevance: number;
}

export interface MemoryContext {
  sessionId: string;
  shortTerm: ConversationMemory[];
  longTerm: KnowledgeDocument[];
  workingMemory: Map<string, any>;
}

export interface ConversationMemory {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// ============================================
// BUSINESS INTELLIGENCE TYPES (Option C)
// ============================================

export interface AnalyticsMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  category: MetricCategory;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export enum MetricCategory {
  FINANCIAL = 'financial',
  OPERATIONAL = 'operational',
  STRATEGIC = 'strategic',
  MARKET = 'market',
  PERFORMANCE = 'performance',
}

export interface ForecastModel {
  id: string;
  name: string;
  type: 'time-series' | 'regression' | 'classification' | 'clustering';
  accuracy: number;
  predictions: Prediction[];
  trainingData: any[];
}

export interface Prediction {
  metric: string;
  value: number;
  confidence: number;
  timeframe: string;
  factors: string[];
}

export interface DecisionSupport {
  scenario: string;
  options: DecisionOption[];
  recommendation: string;
  reasoning: string[];
  confidence: number;
  risks: Risk[];
}

export interface DecisionOption {
  id: string;
  name: string;
  pros: string[];
  cons: string[];
  score: number;
  expectedOutcome: string;
}

export interface Risk {
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  probability: number;
  mitigation: string;
}

// ============================================
// WORKFLOW AUTOMATION TYPES (Option D)
// ============================================

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  status: 'draft' | 'active' | 'paused' | 'completed';
  triggers: WorkflowTrigger[];
  schedule?: CronSchedule;
  metadata?: Record<string, any>;
}

export interface WorkflowStep {
  id: string;
  name: string;
  type: 'action' | 'condition' | 'loop' | 'parallel' | 'function';
  config: any;
  next?: string | string[];
  onError?: string;
}

export interface WorkflowTrigger {
  type: 'manual' | 'schedule' | 'event' | 'webhook';
  config: any;
}

export interface CronSchedule {
  expression: string;
  timezone: string;
  nextRun?: Date;
}

export interface FunctionDefinition {
  name: string;
  description: string;
  parameters: FunctionParameter[];
  handler: string;
  category: string;
}

export interface FunctionParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  description: string;
  required: boolean;
  default?: any;
}

export interface ToolIntegration {
  id: string;
  name: string;
  type: string;
  config: Record<string, any>;
  enabled: boolean;
  functions: FunctionDefinition[];
}

// ============================================
// UNIFIED SYSTEM TYPES
// ============================================

export interface SovereignSystem {
  orchestrator: AgentOrchestrator;
  knowledge: KnowledgeManager;
  intelligence: BusinessIntelligence;
  workflows: WorkflowEngine;
  config: SystemConfig;
}

export interface AgentOrchestrator {
  agents: Map<string, Agent>;
  tasks: Map<string, AgentTask>;
  route: (task: AgentTask) => Promise<Agent>;
  execute: (task: AgentTask, agent: Agent) => Promise<any>;
}

export interface KnowledgeManager {
  documents: Map<string, KnowledgeDocument>;
  memory: MemoryContext;
  search: (query: string, limit?: number) => Promise<VectorSearchResult[]>;
  store: (doc: KnowledgeDocument) => Promise<void>;
}

export interface BusinessIntelligence {
  metrics: Map<string, AnalyticsMetric>;
  forecasts: Map<string, ForecastModel>;
  analyze: (data: any) => Promise<AnalyticsMetric[]>;
  predict: (metric: string, horizon: number) => Promise<Prediction[]>;
  recommend: (scenario: string) => Promise<DecisionSupport>;
}

export interface WorkflowEngine {
  workflows: Map<string, Workflow>;
  integrations: Map<string, ToolIntegration>;
  execute: (workflowId: string, input?: any) => Promise<WorkflowExecution>;
  schedule: (workflow: Workflow) => Promise<void>;
}

export interface WorkflowExecution {
  id: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  currentStep?: string;
  results: Map<string, any>;
  startedAt: Date;
  completedAt?: Date;
  error?: string;
}

export interface SystemConfig {
  providers: {
    openai?: { apiKey: string; model?: string };
    anthropic?: { apiKey: string; model?: string };
    ollama?: { baseUrl: string; model?: string };
    perplexity?: { apiKey: string; model?: string };
  };
  vectorDb?: {
    type: 'pinecone' | 'weaviate' | 'qdrant' | 'local';
    config: Record<string, any>;
  };
  features: {
    multiAgent: boolean;
    knowledge: boolean;
    intelligence: boolean;
    workflows: boolean;
  };
}

// ============================================
// API REQUEST/RESPONSE TYPES
// ============================================

export interface SovereignRequest {
  type: 'agent' | 'knowledge' | 'intelligence' | 'workflow';
  action: string;
  payload: any;
  context?: {
    sessionId?: string;
    userId?: string;
    metadata?: Record<string, any>;
  };
}

export interface SovereignResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  metadata?: {
    processingTime: number;
    agentUsed?: string;
    tokensUsed?: number;
  };
}
