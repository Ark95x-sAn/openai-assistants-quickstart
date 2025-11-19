"use client";

import React, { useState } from "react";
import styles from "./partisan.module.css";

export default function PartisanIntelligencePage() {
  const [command, setCommand] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [useCloud, setUseCloud] = useState(false);
  const [commandType, setCommandType] = useState("general");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/partisan/command", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          command: {
            action: commandType,
            original_input: command,
          },
          use_cloud: useCloud,
          type: commandType,
          timestamp: new Date().toISOString(),
          source: "web_interface",
        }),
      });

      const data = await res.json();
      setResponse(data);
    } catch (error) {
      console.error("Error:", error);
      setResponse({
        error: "Failed to communicate with Partisan Intelligence Agency",
      });
    } finally {
      setLoading(false);
    }
  };

  const quickCommands = [
    {
      label: "Analyze Partisan Perspectives",
      command: "analyze partisan perspectives on climate change",
      type: "partisan_analysis",
    },
    {
      label: "Detect Bias",
      command: "detect bias in news coverage of economic policy",
      type: "bias_detection",
    },
    {
      label: "Gather Intelligence",
      command: "gather intelligence on voting patterns in swing states",
      type: "research",
    },
    {
      label: "Research Topic",
      command: "research current trends in political polarization",
      type: "research",
    },
  ];

  const handleQuickCommand = (cmd: string, type: string) => {
    setCommand(cmd);
    setCommandType(type);
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>🎯 Partisan Intelligence AI Agency</h1>
          <p className={styles.subtitle}>
            Multi-layered AI system for partisan analysis, bias detection, and
            intelligence gathering
          </p>
        </div>

        <div className={styles.architecture}>
          <div className={styles.architectureFlow}>
            <span>🖥️ Terminal PC</span>
            <span>↔</span>
            <span>🤖 Local AI Agency</span>
            <span>↔</span>
            <span>☁️ Cloud AI</span>
            <span>↔</span>
            <span>🌐 Global Website</span>
          </div>
        </div>

        <div className={styles.quickCommands}>
          <h3>Quick Commands:</h3>
          <div className={styles.commandButtons}>
            {quickCommands.map((cmd, index) => (
              <button
                key={index}
                onClick={() => handleQuickCommand(cmd.command, cmd.type)}
                className={styles.quickCommandBtn}
              >
                {cmd.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="commandType">Command Type:</label>
            <select
              id="commandType"
              value={commandType}
              onChange={(e) => setCommandType(e.target.value)}
              className={styles.select}
            >
              <option value="general">General</option>
              <option value="partisan_analysis">Partisan Analysis</option>
              <option value="bias_detection">Bias Detection</option>
              <option value="research">Research/Intelligence</option>
              <option value="creative">Creative Generation</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="command">Command:</label>
            <textarea
              id="command"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Enter your command... (e.g., 'analyze partisan perspectives on healthcare reform')"
              rows={4}
              className={styles.textarea}
            />
          </div>

          <div className={styles.options}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={useCloud}
                onChange={(e) => setUseCloud(e.target.checked)}
              />
              <span>Use Cloud AI Augmentation</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || !command.trim()}
            className={styles.submitBtn}
          >
            {loading ? "Processing..." : "Execute Command"}
          </button>
        </form>

        {response && (
          <div className={styles.responseContainer}>
            <h3>Response:</h3>
            {response.error ? (
              <div className={styles.error}>
                <p>❌ Error: {response.error}</p>
              </div>
            ) : (
              <div className={styles.response}>
                <div className={styles.responseHeader}>
                  {response.layers_used && (
                    <p>
                      <strong>Layers Used:</strong>{" "}
                      {response.layers_used.join(" → ")}
                    </p>
                  )}
                  {response.confidence && (
                    <p>
                      <strong>Confidence:</strong>{" "}
                      {(response.confidence * 100).toFixed(1)}%
                    </p>
                  )}
                  {response.timestamp && (
                    <p>
                      <strong>Timestamp:</strong> {response.timestamp}
                    </p>
                  )}
                </div>

                <div className={styles.responseContent}>
                  {typeof response.content === "object" ? (
                    <pre>{JSON.stringify(response.content, null, 2)}</pre>
                  ) : (
                    <div className={styles.markdown}>
                      {response.content.split("\n").map((line: string, i: number) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>

                {response.layer_contributions && (
                  <details className={styles.details}>
                    <summary>View Layer Contributions</summary>
                    <pre>
                      {JSON.stringify(response.layer_contributions, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            )}
          </div>
        )}

        <div className={styles.info}>
          <h3>System Capabilities:</h3>
          <ul>
            <li>
              <strong>Partisan Analysis:</strong> Analyze topics from multiple
              political perspectives
            </li>
            <li>
              <strong>Bias Detection:</strong> Identify cognitive and political
              biases in content
            </li>
            <li>
              <strong>Intelligence Gathering:</strong> Research and synthesize
              information from multiple sources
            </li>
            <li>
              <strong>Multi-Layer Processing:</strong> Local-first with optional
              cloud augmentation
            </li>
            <li>
              <strong>Privacy-Preserving:</strong> Sensitive data processed
              locally
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
