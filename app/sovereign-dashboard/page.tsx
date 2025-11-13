"use client";

import React, { useState, useEffect } from 'react';
import styles from './dashboard.module.css';

interface SystemStatus {
  timestamp: string;
  version: string;
  config: any;
  agents: any;
  knowledge: any;
  intelligence: any;
  workflows: any;
}

export default function SovereignDashboard() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'agents' | 'knowledge' | 'intelligence' | 'workflows'>('overview');

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/sovereign?action=status');
      const data = await response.json();
      if (data.success) {
        setStatus(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch status:', error);
    }
  };

  const handleQuery = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/sovereign/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          options: {
            useKnowledge: true,
            useIntelligence: true,
            useWorkflows: false,
          },
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Query failed:', error);
      setResult({ success: false, error: { message: 'Query failed' } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Sovereign Mission System</h1>
        <div className={styles.version}>
          {status && `v${status.version} • ${new Date(status.timestamp).toLocaleString()}`}
        </div>
      </header>

      <div className={styles.tabs}>
        <button
          className={activeTab === 'overview' ? styles.activeTab : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={activeTab === 'agents' ? styles.activeTab : ''}
          onClick={() => setActiveTab('agents')}
        >
          Multi-Agent
        </button>
        <button
          className={activeTab === 'knowledge' ? styles.activeTab : ''}
          onClick={() => setActiveTab('knowledge')}
        >
          Knowledge
        </button>
        <button
          className={activeTab === 'intelligence' ? styles.activeTab : ''}
          onClick={() => setActiveTab('intelligence')}
        >
          Intelligence
        </button>
        <button
          className={activeTab === 'workflows' ? styles.activeTab : ''}
          onClick={() => setActiveTab('workflows')}
        >
          Workflows
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'overview' && (
          <div className={styles.overview}>
            <div className={styles.querySection}>
              <h2>Intelligent Query</h2>
              <div className={styles.queryInput}>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask anything... The system will leverage all AI agents, knowledge, and intelligence capabilities."
                  rows={3}
                />
                <button onClick={handleQuery} disabled={loading}>
                  {loading ? 'Processing...' : 'Submit Query'}
                </button>
              </div>
              {result && (
                <div className={styles.queryResult}>
                  <h3>{result.success ? 'Result' : 'Error'}</h3>
                  <pre>{JSON.stringify(result, null, 2)}</pre>
                </div>
              )}
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Multi-Agent System</h3>
                {status?.agents && (
                  <>
                    <div className={styles.statValue}>{status.agents.agents?.length || 0}</div>
                    <div className={styles.statLabel}>Active Agents</div>
                    <div className={styles.statDetail}>
                      {status.agents.activeTasks || 0} tasks in progress
                    </div>
                  </>
                )}
              </div>

              <div className={styles.statCard}>
                <h3>Knowledge Base</h3>
                {status?.knowledge && (
                  <>
                    <div className={styles.statValue}>{status.knowledge.totalDocuments || 0}</div>
                    <div className={styles.statLabel}>Documents</div>
                    <div className={styles.statDetail}>
                      {status.knowledge.totalTags || 0} tags indexed
                    </div>
                  </>
                )}
              </div>

              <div className={styles.statCard}>
                <h3>Intelligence Engine</h3>
                {status?.intelligence && (
                  <>
                    <div className={styles.statValue}>{status.intelligence.totalMetrics || 0}</div>
                    <div className={styles.statLabel}>Metrics Tracked</div>
                    <div className={styles.statDetail}>
                      {status.intelligence.activeForecasts || 0} active forecasts
                    </div>
                  </>
                )}
              </div>

              <div className={styles.statCard}>
                <h3>Workflow Engine</h3>
                {status?.workflows && (
                  <>
                    <div className={styles.statValue}>{status.workflows.totalWorkflows || 0}</div>
                    <div className={styles.statLabel}>Workflows</div>
                    <div className={styles.statDetail}>
                      {status.workflows.activeWorkflows || 0} active
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agents' && (
          <div className={styles.section}>
            <h2>Multi-Agent Orchestration</h2>
            {status?.agents?.agents && (
              <div className={styles.agentList}>
                {status.agents.agents.map((agent: any) => (
                  <div key={agent.id} className={styles.agentCard}>
                    <h3>{agent.name}</h3>
                    <div className={styles.agentStatus}>
                      <span className={`${styles.statusBadge} ${styles[agent.status]}`}>
                        {agent.status}
                      </span>
                      <span className={styles.provider}>{agent.provider}</span>
                    </div>
                    <div className={styles.agentStats}>
                      <div>Active: {agent.activeTasks}</div>
                      <div>Completed: {agent.completedTasks}</div>
                      <div>Failed: {agent.failedTasks}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'knowledge' && (
          <div className={styles.section}>
            <h2>Knowledge Management</h2>
            {status?.knowledge && (
              <div className={styles.knowledgeStats}>
                <div className={styles.statRow}>
                  <span>Total Documents:</span>
                  <span>{status.knowledge.totalDocuments}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Total Tags:</span>
                  <span>{status.knowledge.totalTags}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Short-term Memory:</span>
                  <span>{status.knowledge.shortTermMemorySize} messages</span>
                </div>
                <div className={styles.statRow}>
                  <span>Long-term Memory:</span>
                  <span>{status.knowledge.longTermMemorySize} documents</span>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'intelligence' && (
          <div className={styles.section}>
            <h2>Business Intelligence</h2>
            {status?.intelligence && (
              <div className={styles.intelligenceStats}>
                <div className={styles.statRow}>
                  <span>Total Metrics:</span>
                  <span>{status.intelligence.totalMetrics}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Active Forecasts:</span>
                  <span>{status.intelligence.activeForecasts}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Cached Decisions:</span>
                  <span>{status.intelligence.cachedDecisions}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Average Accuracy:</span>
                  <span>{((status.intelligence.forecastAccuracy || 0) * 100).toFixed(1)}%</span>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'workflows' && (
          <div className={styles.section}>
            <h2>Workflow Automation</h2>
            {status?.workflows && (
              <div className={styles.workflowStats}>
                <div className={styles.statRow}>
                  <span>Total Workflows:</span>
                  <span>{status.workflows.totalWorkflows}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Active Workflows:</span>
                  <span>{status.workflows.activeWorkflows}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Total Executions:</span>
                  <span>{status.workflows.totalExecutions}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Scheduled Tasks:</span>
                  <span>{status.workflows.scheduledTasks}</span>
                </div>
                <div className={styles.statRow}>
                  <span>Registered Functions:</span>
                  <span>{status.workflows.registeredFunctions}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
