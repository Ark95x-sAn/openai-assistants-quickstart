/**
 * Sovereign Mission System - Main Integration Layer
 * Unifies Multi-Agent, Knowledge, Intelligence, and Workflow capabilities
 */

import { SovereignSystem, SovereignRequest, SovereignResponse } from './core/types';
import { SOVEREIGN_CONFIG } from './core/config';
import { orchestrator, SovereignOrchestrator } from './agents/orchestrator';
import { knowledgeManager, SovereignKnowledgeManager } from './knowledge/manager';
import { intelligenceEngine, SovereignIntelligenceEngine } from './intelligence/engine';
import { workflowEngine, SovereignWorkflowEngine } from './workflows/engine';

export class SovereignMissionSystem implements SovereignSystem {
  public orchestrator: SovereignOrchestrator;
  public knowledge: SovereignKnowledgeManager;
  public intelligence: SovereignIntelligenceEngine;
  public workflows: SovereignWorkflowEngine;
  public config: typeof SOVEREIGN_CONFIG;

  constructor() {
    this.orchestrator = orchestrator;
    this.knowledge = knowledgeManager;
    this.intelligence = intelligenceEngine;
    this.workflows = workflowEngine;
    this.config = SOVEREIGN_CONFIG;
  }

  /**
   * Process a unified request across all systems
   */
  async process(request: SovereignRequest): Promise<SovereignResponse> {
    const startTime = Date.now();

    try {
      let result: any;

      switch (request.type) {
        case 'agent':
          result = await this.handleAgentRequest(request);
          break;

        case 'knowledge':
          result = await this.handleKnowledgeRequest(request);
          break;

        case 'intelligence':
          result = await this.handleIntelligenceRequest(request);
          break;

        case 'workflow':
          result = await this.handleWorkflowRequest(request);
          break;

        default:
          throw new Error(`Unknown request type: ${request.type}`);
      }

      const processingTime = Date.now() - startTime;

      return {
        success: true,
        data: result,
        metadata: {
          processingTime,
        },
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;

      return {
        success: false,
        error: {
          code: 'PROCESSING_ERROR',
          message: (error as Error).message,
        },
        metadata: {
          processingTime,
        },
      };
    }
  }

  /**
   * Handle agent-related requests
   */
  private async handleAgentRequest(request: SovereignRequest): Promise<any> {
    const { action, payload } = request;

    switch (action) {
      case 'submit_task':
        return this.orchestrator.submitTask(
          payload.type,
          payload.payload,
          payload.priority
        );

      case 'get_status':
        return this.orchestrator.getStatus();

      case 'create_task':
        return this.orchestrator.createTask(
          payload.type,
          payload.payload,
          payload.priority
        );

      default:
        throw new Error(`Unknown agent action: ${action}`);
    }
  }

  /**
   * Handle knowledge-related requests
   */
  private async handleKnowledgeRequest(request: SovereignRequest): Promise<any> {
    const { action, payload } = request;

    switch (action) {
      case 'search':
        return this.knowledge.search(payload.query, payload.limit);

      case 'hybrid_search':
        return this.knowledge.hybridSearch(
          payload.query,
          payload.tags,
          payload.limit
        );

      case 'store':
        return this.knowledge.store(payload.document);

      case 'get_context':
        return this.knowledge.getContext(payload.query, payload.includeMemory);

      case 'add_memory':
        return this.knowledge.addToMemory(
          payload.role,
          payload.content,
          payload.metadata
        );

      case 'get_stats':
        return this.knowledge.getStats();

      default:
        throw new Error(`Unknown knowledge action: ${action}`);
    }
  }

  /**
   * Handle intelligence-related requests
   */
  private async handleIntelligenceRequest(request: SovereignRequest): Promise<any> {
    const { action, payload } = request;

    switch (action) {
      case 'analyze':
        return this.intelligence.analyze(payload.data);

      case 'predict':
        return this.intelligence.predict(payload.metric, payload.horizon);

      case 'recommend':
        return this.intelligence.recommend(payload.scenario);

      case 'get_stats':
        return this.intelligence.getStats();

      default:
        throw new Error(`Unknown intelligence action: ${action}`);
    }
  }

  /**
   * Handle workflow-related requests
   */
  private async handleWorkflowRequest(request: SovereignRequest): Promise<any> {
    const { action, payload } = request;

    switch (action) {
      case 'execute':
        return this.workflows.execute(payload.workflowId, payload.input);

      case 'create':
        return this.workflows.createWorkflow(
          payload.name,
          payload.description,
          payload.steps
        );

      case 'schedule':
        const workflow = this.workflows.workflows.get(payload.workflowId);
        if (!workflow) {
          throw new Error(`Workflow ${payload.workflowId} not found`);
        }
        return this.workflows.schedule(workflow);

      case 'get_history':
        return this.workflows.getExecutionHistory(payload.workflowId);

      case 'get_stats':
        return this.workflows.getStats();

      default:
        throw new Error(`Unknown workflow action: ${action}`);
    }
  }

  /**
   * Unified intelligent query that leverages all systems
   */
  async intelligentQuery(query: string, options?: {
    useKnowledge?: boolean;
    useIntelligence?: boolean;
    useWorkflows?: boolean;
    agentType?: string;
  }): Promise<any> {
    const opts = {
      useKnowledge: true,
      useIntelligence: true,
      useWorkflows: false,
      ...options,
    };

    // 1. Gather context from knowledge base
    let context = '';
    if (opts.useKnowledge) {
      context = await this.knowledge.getContext(query);
    }

    // 2. Get relevant analytics if requested
    let insights: any = null;
    if (opts.useIntelligence) {
      // Analyze recent metrics related to query
      insights = this.intelligence.getStats();
    }

    // 3. Build enhanced prompt
    const enhancedPrompt = this.buildEnhancedPrompt(query, context, insights);

    // 4. Submit to agent orchestrator
    const result = await this.orchestrator.submitTask(
      opts.agentType || 'text-generation',
      { prompt: enhancedPrompt, originalQuery: query }
    );

    // 5. Store result in knowledge base
    if (opts.useKnowledge) {
      const doc = this.knowledge.createDocument(
        JSON.stringify(result),
        {
          type: 'text',
          source: 'intelligent_query',
          category: 'response',
        },
        ['query-result']
      );
      await this.knowledge.store(doc);
    }

    return result;
  }

  /**
   * Build enhanced prompt with context and insights
   */
  private buildEnhancedPrompt(query: string, context: string, insights: any): string {
    let prompt = `Query: ${query}\n\n`;

    if (context) {
      prompt += `Context:\n${context}\n\n`;
    }

    if (insights) {
      prompt += `System Insights:\n${JSON.stringify(insights, null, 2)}\n\n`;
    }

    prompt += 'Please provide a comprehensive response based on the above information.';

    return prompt;
  }

  /**
   * Get complete system status
   */
  getSystemStatus() {
    return {
      timestamp: new Date(),
      version: '1.0.0',
      config: {
        multiAgent: this.config.features.multiAgent,
        knowledge: this.config.features.knowledge,
        intelligence: this.config.features.intelligence,
        workflows: this.config.features.workflows,
      },
      agents: this.orchestrator.getStatus(),
      knowledge: this.knowledge.getStats(),
      intelligence: this.intelligence.getStats(),
      workflows: this.workflows.getStats(),
    };
  }

  /**
   * Initialize system with seed data
   */
  async initialize(seedData?: any): Promise<void> {
    console.log('Initializing Sovereign Mission System...');

    // Initialize knowledge base with seed data
    if (seedData?.documents) {
      await this.knowledge.batchStore(seedData.documents);
    }

    // Register default integrations
    this.registerDefaultIntegrations();

    // Create sample workflows if needed
    if (seedData?.workflows) {
      seedData.workflows.forEach((wf: any) => {
        this.workflows.createWorkflow(wf.name, wf.description, wf.steps);
      });
    }

    console.log('Sovereign Mission System initialized successfully');
  }

  /**
   * Register default tool integrations
   */
  private registerDefaultIntegrations(): void {
    // Web Search Integration
    this.workflows.registerIntegration({
      id: 'web-search',
      name: 'Web Search',
      type: 'search',
      config: {},
      enabled: true,
      functions: [
        {
          name: 'search_web',
          description: 'Search the web for information',
          parameters: [
            {
              name: 'query',
              type: 'string',
              description: 'Search query',
              required: true,
            },
          ],
          handler: 'search_web',
          category: 'search',
        },
      ],
    });

    // Data Analysis Integration
    this.workflows.registerIntegration({
      id: 'data-analysis',
      name: 'Data Analysis',
      type: 'analysis',
      config: {},
      enabled: true,
      functions: [
        {
          name: 'analyze_dataset',
          description: 'Analyze a dataset',
          parameters: [
            {
              name: 'data',
              type: 'array',
              description: 'Dataset to analyze',
              required: true,
            },
          ],
          handler: 'analyze_dataset',
          category: 'analysis',
        },
      ],
    });
  }

  /**
   * Shutdown system gracefully
   */
  async shutdown(): Promise<void> {
    console.log('Shutting down Sovereign Mission System...');

    // Export knowledge base
    const knowledgeExport = this.knowledge.export();
    console.log(`Exported ${knowledgeExport.documents.length} documents`);

    console.log('Sovereign Mission System shutdown complete');
  }
}

// Export singleton instance
export const sovereignSystem = new SovereignMissionSystem();

// Export individual components for direct access
export {
  orchestrator,
  knowledgeManager,
  intelligenceEngine,
  workflowEngine,
};

// Export types
export * from './core/types';
export * from './core/config';
