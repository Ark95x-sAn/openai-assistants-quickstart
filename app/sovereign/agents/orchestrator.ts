/**
 * Multi-Agent Orchestration System (Option A)
 * Coordinates multiple AI providers for optimal task execution
 */

import {
  Agent,
  AgentTask,
  AgentOrchestrator,
  AIProvider,
  AgentCapability,
  OrchestratorConfig,
} from '../core/types';
import { AGENT_DEFINITIONS, SYSTEM_CONSTANTS } from '../core/config';

export class SovereignOrchestrator implements AgentOrchestrator {
  public agents: Map<string, Agent>;
  public tasks: Map<string, AgentTask>;
  private config: OrchestratorConfig;
  private taskQueue: AgentTask[] = [];
  private executionHistory: Map<string, any[]> = new Map();

  constructor(config?: Partial<OrchestratorConfig>) {
    this.agents = new Map();
    this.tasks = new Map();

    // Initialize agents from definitions
    AGENT_DEFINITIONS.forEach((agentDef) => {
      this.agents.set(agentDef.id, { ...agentDef });
    });

    this.config = {
      agents: Array.from(this.agents.values()),
      routingStrategy: config?.routingStrategy || 'intelligent',
      fallbackEnabled: config?.fallbackEnabled !== false,
      maxRetries: config?.maxRetries || SYSTEM_CONSTANTS.MAX_AGENT_RETRIES,
    };
  }

  /**
   * Intelligent routing algorithm to select the best agent for a task
   */
  async route(task: AgentTask): Promise<Agent> {
    const { type, payload } = task;

    switch (this.config.routingStrategy) {
      case 'capability-based':
        return this.routeByCapability(task);

      case 'load-balanced':
        return this.routeByLoad(task);

      case 'intelligent':
        return this.routeIntelligent(task);

      case 'round-robin':
      default:
        return this.routeRoundRobin(task);
    }
  }

  /**
   * Route based on agent capabilities
   */
  private routeByCapability(task: AgentTask): Agent {
    const requiredCapabilities = this.determineRequiredCapabilities(task);

    // Find agents with matching capabilities
    const capableAgents = Array.from(this.agents.values()).filter(agent =>
      agent.status === 'active' &&
      requiredCapabilities.every(cap => agent.capabilities.includes(cap))
    );

    if (capableAgents.length === 0) {
      throw new Error(`No capable agent found for task type: ${task.type}`);
    }

    // Return highest priority capable agent
    return capableAgents.sort((a, b) =>
      (a.metadata?.priority || 999) - (b.metadata?.priority || 999)
    )[0];
  }

  /**
   * Route based on current agent load
   */
  private routeByLoad(task: AgentTask): Agent {
    const activeAgents = Array.from(this.agents.values()).filter(
      agent => agent.status === 'active'
    );

    // Find agent with least tasks
    const agentLoads = activeAgents.map(agent => ({
      agent,
      load: Array.from(this.tasks.values()).filter(
        t => t.assignedAgent === agent.id && t.status === 'in_progress'
      ).length,
    }));

    agentLoads.sort((a, b) => a.load - b.load);

    return agentLoads[0].agent;
  }

  /**
   * Intelligent routing combining multiple factors
   */
  private async routeIntelligent(task: AgentTask): Promise<Agent> {
    const { type, payload, priority } = task;

    // Scoring algorithm for agent selection
    const scores = Array.from(this.agents.values())
      .filter(agent => agent.status === 'active')
      .map(agent => {
        let score = 0;

        // Factor 1: Capability match
        const requiredCaps = this.determineRequiredCapabilities(task);
        const capabilityScore = requiredCaps.filter(cap =>
          agent.capabilities.includes(cap)
        ).length / requiredCaps.length;
        score += capabilityScore * 40;

        // Factor 2: Current load (inverse)
        const currentLoad = Array.from(this.tasks.values()).filter(
          t => t.assignedAgent === agent.id && t.status === 'in_progress'
        ).length;
        score += Math.max(0, 30 - currentLoad * 10);

        // Factor 3: Historical performance
        const history = this.executionHistory.get(agent.id) || [];
        const successRate = history.length > 0
          ? history.filter(h => h.success).length / history.length
          : 0.5;
        score += successRate * 20;

        // Factor 4: Agent priority
        score += (10 - (agent.metadata?.priority || 5)) * 2;

        return { agent, score };
      });

    scores.sort((a, b) => b.score - a.score);

    if (scores.length === 0) {
      throw new Error('No active agents available');
    }

    return scores[0].agent;
  }

  /**
   * Simple round-robin routing
   */
  private routeRoundRobin(task: AgentTask): Agent {
    const activeAgents = Array.from(this.agents.values()).filter(
      agent => agent.status === 'active'
    );

    const taskCount = this.tasks.size;
    return activeAgents[taskCount % activeAgents.length];
  }

  /**
   * Determine required capabilities based on task
   */
  private determineRequiredCapabilities(task: AgentTask): AgentCapability[] {
    const { type, payload } = task;

    const capabilityMap: Record<string, AgentCapability[]> = {
      'text-generation': [AgentCapability.TEXT_GENERATION],
      'code-generation': [AgentCapability.CODE_GENERATION],
      'analysis': [AgentCapability.ANALYSIS, AgentCapability.REASONING],
      'search': [AgentCapability.SEARCH],
      'function-call': [AgentCapability.FUNCTION_CALLING],
      'creative': [AgentCapability.CREATIVE, AgentCapability.TEXT_GENERATION],
      'complex-reasoning': [AgentCapability.REASONING, AgentCapability.ANALYSIS],
    };

    return capabilityMap[type] || [AgentCapability.TEXT_GENERATION];
  }

  /**
   * Execute a task with the assigned agent
   */
  async execute(task: AgentTask, agent: Agent): Promise<any> {
    let attempt = 0;
    let lastError: any = null;

    while (attempt < this.config.maxRetries) {
      try {
        task.status = 'in_progress';
        task.assignedAgent = agent.id;
        this.tasks.set(task.id, task);

        // Route to appropriate provider
        const result = await this.executeWithProvider(agent, task);

        // Update task
        task.status = 'completed';
        task.result = result;
        task.completedAt = new Date();
        this.tasks.set(task.id, task);

        // Record success
        this.recordExecution(agent.id, true, result);

        return result;
      } catch (error) {
        lastError = error;
        attempt++;

        console.error(`Agent ${agent.id} failed attempt ${attempt}:`, error);

        if (attempt < this.config.maxRetries) {
          // Try fallback agent if enabled
          if (this.config.fallbackEnabled) {
            const fallbackAgent = await this.getFallbackAgent(agent, task);
            if (fallbackAgent) {
              agent = fallbackAgent;
              console.log(`Falling back to agent: ${agent.id}`);
            }
          }

          // Exponential backoff
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }

    // All retries failed
    task.status = 'failed';
    task.error = lastError?.message || 'Task execution failed';
    this.tasks.set(task.id, task);
    this.recordExecution(agent.id, false, lastError);

    throw new Error(`Task ${task.id} failed after ${attempt} attempts: ${lastError?.message}`);
  }

  /**
   * Execute task with specific AI provider
   */
  private async executeWithProvider(agent: Agent, task: AgentTask): Promise<any> {
    const { provider, model } = agent;
    const { payload } = task;

    switch (provider) {
      case AIProvider.OPENAI:
        return this.executeOpenAI(model, payload);

      case AIProvider.ANTHROPIC:
        return this.executeAnthropic(model, payload);

      case AIProvider.OLLAMA:
        return this.executeOllama(model, payload);

      case AIProvider.PERPLEXITY:
        return this.executePerplexity(model, payload);

      default:
        throw new Error(`Unsupported provider: ${provider}`);
    }
  }

  /**
   * Execute with OpenAI
   */
  private async executeOpenAI(model: string, payload: any): Promise<any> {
    // This will integrate with existing OpenAI assistant
    const response = await fetch('/api/sovereign/agents/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, payload }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI execution failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Execute with Anthropic Claude
   */
  private async executeAnthropic(model: string, payload: any): Promise<any> {
    const response = await fetch('/api/sovereign/agents/anthropic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, payload }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic execution failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Execute with Ollama (local)
   */
  private async executeOllama(model: string, payload: any): Promise<any> {
    const response = await fetch('/api/sovereign/agents/ollama', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, payload }),
    });

    if (!response.ok) {
      throw new Error(`Ollama execution failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Execute with Perplexity
   */
  private async executePerplexity(model: string, payload: any): Promise<any> {
    const response = await fetch('/api/sovereign/agents/perplexity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, payload }),
    });

    if (!response.ok) {
      throw new Error(`Perplexity execution failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get fallback agent when primary fails
   */
  private async getFallbackAgent(failedAgent: Agent, task: AgentTask): Promise<Agent | null> {
    const alternativeAgents = Array.from(this.agents.values()).filter(
      agent =>
        agent.id !== failedAgent.id &&
        agent.status === 'active' &&
        this.determineRequiredCapabilities(task).some(cap =>
          agent.capabilities.includes(cap)
        )
    );

    if (alternativeAgents.length === 0) {
      return null;
    }

    // Return highest priority alternative
    return alternativeAgents.sort((a, b) =>
      (a.metadata?.priority || 999) - (b.metadata?.priority || 999)
    )[0];
  }

  /**
   * Record execution for performance tracking
   */
  private recordExecution(agentId: string, success: boolean, result: any): void {
    if (!this.executionHistory.has(agentId)) {
      this.executionHistory.set(agentId, []);
    }

    const history = this.executionHistory.get(agentId)!;
    history.push({
      timestamp: new Date(),
      success,
      result: success ? result : null,
      error: !success ? result : null,
    });

    // Keep last 100 executions
    if (history.length > 100) {
      history.shift();
    }
  }

  /**
   * Get orchestrator status
   */
  getStatus() {
    return {
      agents: Array.from(this.agents.values()).map(agent => ({
        id: agent.id,
        name: agent.name,
        provider: agent.provider,
        status: agent.status,
        activeTasks: Array.from(this.tasks.values()).filter(
          t => t.assignedAgent === agent.id && t.status === 'in_progress'
        ).length,
        completedTasks: Array.from(this.tasks.values()).filter(
          t => t.assignedAgent === agent.id && t.status === 'completed'
        ).length,
        failedTasks: Array.from(this.tasks.values()).filter(
          t => t.assignedAgent === agent.id && t.status === 'failed'
        ).length,
      })),
      totalTasks: this.tasks.size,
      pendingTasks: Array.from(this.tasks.values()).filter(t => t.status === 'pending').length,
      activeTasks: Array.from(this.tasks.values()).filter(t => t.status === 'in_progress').length,
      completedTasks: Array.from(this.tasks.values()).filter(t => t.status === 'completed').length,
      config: this.config,
    };
  }

  /**
   * Create a new task
   */
  createTask(type: string, payload: any, priority: number = 5): AgentTask {
    const task: AgentTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      priority,
      payload,
      status: 'pending',
      createdAt: new Date(),
    };

    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Submit and execute a task
   */
  async submitTask(type: string, payload: any, priority?: number): Promise<any> {
    const task = this.createTask(type, payload, priority);
    const agent = await this.route(task);
    return this.execute(task, agent);
  }
}

// Export singleton instance
export const orchestrator = new SovereignOrchestrator();
