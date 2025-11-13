/**
 * Workflow Automation Engine (Option D)
 * Manages custom workflows, tool integrations, and process orchestration
 */

import {
  WorkflowEngine,
  Workflow,
  WorkflowStep,
  WorkflowExecution,
  WorkflowTrigger,
  ToolIntegration,
  FunctionDefinition,
} from '../core/types';
import { SYSTEM_CONSTANTS } from '../core/config';

export class SovereignWorkflowEngine implements WorkflowEngine {
  public workflows: Map<string, Workflow>;
  public integrations: Map<string, ToolIntegration>;
  private executions: Map<string, WorkflowExecution>;
  private scheduledTasks: Map<string, NodeJS.Timeout>;
  private functionRegistry: Map<string, Function>;

  constructor() {
    this.workflows = new Map();
    this.integrations = new Map();
    this.executions = new Map();
    this.scheduledTasks = new Map();
    this.functionRegistry = new Map();

    // Register built-in functions
    this.registerBuiltInFunctions();
  }

  /**
   * Execute a workflow
   */
  async execute(workflowId: string, input?: any): Promise<WorkflowExecution> {
    const workflow = this.workflows.get(workflowId);

    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    if (workflow.status !== 'active') {
      throw new Error(`Workflow ${workflowId} is not active`);
    }

    // Create execution record
    const execution: WorkflowExecution = {
      id: `exec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      workflowId,
      status: 'running',
      results: new Map(),
      startedAt: new Date(),
    };

    this.executions.set(execution.id, execution);

    try {
      // Execute steps
      await this.executeSteps(workflow, execution, input);

      execution.status = 'completed';
      execution.completedAt = new Date();
    } catch (error) {
      execution.status = 'failed';
      execution.error = (error as Error).message;
      execution.completedAt = new Date();
      throw error;
    } finally {
      this.executions.set(execution.id, execution);
    }

    return execution;
  }

  /**
   * Execute workflow steps
   */
  private async executeSteps(
    workflow: Workflow,
    execution: WorkflowExecution,
    input: any,
    startStepId?: string
  ): Promise<any> {
    let currentStepId = startStepId || workflow.steps[0]?.id;
    let context = { input, results: execution.results };

    while (currentStepId) {
      const step = workflow.steps.find(s => s.id === currentStepId);

      if (!step) {
        throw new Error(`Step ${currentStepId} not found`);
      }

      execution.currentStep = currentStepId;
      this.executions.set(execution.id, execution);

      try {
        const result = await this.executeStep(step, context);
        execution.results.set(step.id, result);
        context = { ...context, results: execution.results };

        // Determine next step
        currentStepId = this.getNextStep(step, result, context);
      } catch (error) {
        if (step.onError) {
          // Handle error with error step
          currentStepId = step.onError;
          execution.results.set(`${step.id}_error`, (error as Error).message);
        } else {
          throw error;
        }
      }
    }

    return execution.results;
  }

  /**
   * Execute a single step
   */
  private async executeStep(step: WorkflowStep, context: any): Promise<any> {
    switch (step.type) {
      case 'action':
        return this.executeAction(step, context);

      case 'condition':
        return this.evaluateCondition(step, context);

      case 'loop':
        return this.executeLoop(step, context);

      case 'parallel':
        return this.executeParallel(step, context);

      case 'function':
        return this.executeFunction(step, context);

      default:
        throw new Error(`Unknown step type: ${step.type}`);
    }
  }

  /**
   * Execute an action step
   */
  private async executeAction(step: WorkflowStep, context: any): Promise<any> {
    const { action, parameters } = step.config;

    // Replace variables in parameters
    const resolvedParams = this.resolveVariables(parameters, context);

    // Execute action
    switch (action) {
      case 'http_request':
        return this.httpRequest(resolvedParams);

      case 'transform_data':
        return this.transformData(resolvedParams);

      case 'store_data':
        return this.storeData(resolvedParams);

      case 'send_notification':
        return this.sendNotification(resolvedParams);

      default:
        throw new Error(`Unknown action: ${action}`);
    }
  }

  /**
   * Evaluate a condition
   */
  private evaluateCondition(step: WorkflowStep, context: any): boolean {
    const { condition, operator, value } = step.config;

    const resolvedCondition = this.resolveVariables(condition, context);
    const resolvedValue = this.resolveVariables(value, context);

    switch (operator) {
      case 'equals':
        return resolvedCondition === resolvedValue;

      case 'not_equals':
        return resolvedCondition !== resolvedValue;

      case 'greater_than':
        return resolvedCondition > resolvedValue;

      case 'less_than':
        return resolvedCondition < resolvedValue;

      case 'contains':
        return String(resolvedCondition).includes(String(resolvedValue));

      default:
        return false;
    }
  }

  /**
   * Execute a loop
   */
  private async executeLoop(step: WorkflowStep, context: any): Promise<any[]> {
    const { items, steps } = step.config;
    const resolvedItems = this.resolveVariables(items, context);

    if (!Array.isArray(resolvedItems)) {
      throw new Error('Loop items must be an array');
    }

    const results: any[] = [];

    for (const item of resolvedItems) {
      const loopContext = { ...context, item };

      for (const loopStep of steps) {
        const result = await this.executeStep(loopStep, loopContext);
        results.push(result);
      }
    }

    return results;
  }

  /**
   * Execute parallel steps
   */
  private async executeParallel(step: WorkflowStep, context: any): Promise<any[]> {
    const { steps } = step.config;

    const promises = steps.map((parallelStep: WorkflowStep) =>
      this.executeStep(parallelStep, context)
    );

    return Promise.all(promises);
  }

  /**
   * Execute a custom function
   */
  private async executeFunction(step: WorkflowStep, context: any): Promise<any> {
    const { functionName, parameters } = step.config;

    const func = this.functionRegistry.get(functionName);

    if (!func) {
      throw new Error(`Function ${functionName} not found`);
    }

    const resolvedParams = this.resolveVariables(parameters, context);

    return func(resolvedParams, context);
  }

  /**
   * Get next step based on current step result
   */
  private getNextStep(step: WorkflowStep, result: any, context: any): string | undefined {
    if (!step.next) return undefined;

    // If next is a string, return it
    if (typeof step.next === 'string') {
      return step.next;
    }

    // If next is an array (conditional branching)
    if (Array.isArray(step.next)) {
      // For condition steps, branch based on result
      if (step.type === 'condition') {
        return result ? step.next[0] : step.next[1];
      }

      // For other steps, return first next step
      return step.next[0];
    }

    return undefined;
  }

  /**
   * Resolve variables in parameters
   */
  private resolveVariables(value: any, context: any): any {
    if (typeof value === 'string') {
      // Replace {{variable}} patterns
      return value.replace(/\{\{([^}]+)\}\}/g, (match, varName) => {
        const keys = varName.trim().split('.');
        let result = context;

        for (const key of keys) {
          if (result && typeof result === 'object') {
            result = result[key];
          } else {
            return match;
          }
        }

        return result !== undefined ? result : match;
      });
    }

    if (Array.isArray(value)) {
      return value.map(v => this.resolveVariables(v, context));
    }

    if (typeof value === 'object' && value !== null) {
      const resolved: any = {};
      for (const [key, val] of Object.entries(value)) {
        resolved[key] = this.resolveVariables(val, context);
      }
      return resolved;
    }

    return value;
  }

  /**
   * Schedule a workflow
   */
  async schedule(workflow: Workflow): Promise<void> {
    if (!workflow.schedule) {
      throw new Error('Workflow has no schedule');
    }

    // Clear existing schedule
    if (this.scheduledTasks.has(workflow.id)) {
      clearTimeout(this.scheduledTasks.get(workflow.id));
    }

    // Parse cron expression (simplified)
    const interval = this.parseCronExpression(workflow.schedule.expression);

    const task = setInterval(async () => {
      try {
        await this.execute(workflow.id);
      } catch (error) {
        console.error(`Scheduled workflow ${workflow.id} failed:`, error);
      }
    }, interval);

    this.scheduledTasks.set(workflow.id, task as any);
  }

  /**
   * Parse cron expression to interval (simplified)
   */
  private parseCronExpression(expression: string): number {
    // Simplified cron parsing
    // Format: "*/5 * * * *" = every 5 minutes

    const parts = expression.split(' ');

    if (parts[0].startsWith('*/')) {
      const minutes = parseInt(parts[0].substring(2));
      return minutes * 60 * 1000;
    }

    // Default: every hour
    return 60 * 60 * 1000;
  }

  /**
   * Register a custom function
   */
  registerFunction(name: string, handler: Function): void {
    this.functionRegistry.set(name, handler);
  }

  /**
   * Register built-in functions
   */
  private registerBuiltInFunctions(): void {
    // Math functions
    this.registerFunction('add', (params: any) => params.a + params.b);
    this.registerFunction('subtract', (params: any) => params.a - params.b);
    this.registerFunction('multiply', (params: any) => params.a * params.b);
    this.registerFunction('divide', (params: any) => params.a / params.b);

    // String functions
    this.registerFunction('concat', (params: any) => params.strings.join(params.separator || ''));
    this.registerFunction('uppercase', (params: any) => params.text.toUpperCase());
    this.registerFunction('lowercase', (params: any) => params.text.toLowerCase());

    // Array functions
    this.registerFunction('filter', (params: any) => {
      return params.array.filter((item: any) => {
        // Simple filtering logic
        return item !== null && item !== undefined;
      });
    });

    this.registerFunction('map', (params: any) => {
      return params.array.map((item: any) => item);
    });

    // Data functions
    this.registerFunction('parse_json', (params: any) => JSON.parse(params.json));
    this.registerFunction('stringify_json', (params: any) => JSON.stringify(params.object));
  }

  /**
   * Register a tool integration
   */
  registerIntegration(integration: ToolIntegration): void {
    this.integrations.set(integration.id, integration);

    // Register functions from integration
    integration.functions.forEach(func => {
      this.registerFunction(func.name, async (params: any) => {
        return this.executeIntegrationFunction(integration.id, func.name, params);
      });
    });
  }

  /**
   * Execute an integration function
   */
  private async executeIntegrationFunction(
    integrationId: string,
    functionName: string,
    params: any
  ): Promise<any> {
    const integration = this.integrations.get(integrationId);

    if (!integration || !integration.enabled) {
      throw new Error(`Integration ${integrationId} not available`);
    }

    // Make API call to integration
    const response = await fetch(`/api/sovereign/integrations/${integrationId}/${functionName}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`Integration function failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Create a workflow
   */
  createWorkflow(
    name: string,
    description: string,
    steps: WorkflowStep[]
  ): Workflow {
    const workflow: Workflow = {
      id: `workflow-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      description,
      steps,
      status: 'draft',
      triggers: [],
    };

    this.workflows.set(workflow.id, workflow);
    return workflow;
  }

  /**
   * Update workflow
   */
  updateWorkflow(id: string, updates: Partial<Workflow>): void {
    const workflow = this.workflows.get(id);

    if (!workflow) {
      throw new Error(`Workflow ${id} not found`);
    }

    const updated = { ...workflow, ...updates };
    this.workflows.set(id, updated);
  }

  /**
   * Delete workflow
   */
  deleteWorkflow(id: string): boolean {
    // Cancel scheduled task if exists
    if (this.scheduledTasks.has(id)) {
      clearTimeout(this.scheduledTasks.get(id));
      this.scheduledTasks.delete(id);
    }

    return this.workflows.delete(id);
  }

  /**
   * Get workflow execution history
   */
  getExecutionHistory(workflowId?: string): WorkflowExecution[] {
    const executions = Array.from(this.executions.values());

    if (workflowId) {
      return executions.filter(e => e.workflowId === workflowId);
    }

    return executions;
  }

  // ============================================
  // Built-in Action Implementations
  // ============================================

  private async httpRequest(params: any): Promise<any> {
    const { url, method = 'GET', headers = {}, body } = params;

    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`HTTP request failed: ${response.statusText}`);
    }

    return response.json();
  }

  private transformData(params: any): any {
    const { data, transformation } = params;

    switch (transformation) {
      case 'to_array':
        return Array.isArray(data) ? data : [data];

      case 'to_object':
        return typeof data === 'object' ? data : { value: data };

      case 'flatten':
        return Array.isArray(data) ? data.flat() : data;

      default:
        return data;
    }
  }

  private async storeData(params: any): Promise<any> {
    const { key, value } = params;

    // Store in knowledge base
    const response = await fetch('/api/sovereign/knowledge/store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });

    return response.json();
  }

  private async sendNotification(params: any): Promise<any> {
    const { message, channel = 'default' } = params;

    console.log(`[${channel}] ${message}`);

    return { success: true, timestamp: new Date() };
  }

  /**
   * Get workflow engine statistics
   */
  getStats() {
    return {
      totalWorkflows: this.workflows.size,
      activeWorkflows: Array.from(this.workflows.values()).filter(w => w.status === 'active').length,
      totalExecutions: this.executions.size,
      scheduledTasks: this.scheduledTasks.size,
      registeredFunctions: this.functionRegistry.size,
      integrations: this.integrations.size,
    };
  }
}

// Export singleton instance
export const workflowEngine = new SovereignWorkflowEngine();
