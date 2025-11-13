/**
 * Business Intelligence & Analytics Engine (Option C)
 * Provides forecasting, decision support, and advanced analytics
 */

import {
  BusinessIntelligence,
  AnalyticsMetric,
  MetricCategory,
  ForecastModel,
  Prediction,
  DecisionSupport,
  DecisionOption,
  Risk,
} from '../core/types';

export class SovereignIntelligenceEngine implements BusinessIntelligence {
  public metrics: Map<string, AnalyticsMetric>;
  public forecasts: Map<string, ForecastModel>;
  private metricHistory: Map<string, AnalyticsMetric[]>;
  private decisionCache: Map<string, DecisionSupport>;

  constructor() {
    this.metrics = new Map();
    this.forecasts = new Map();
    this.metricHistory = new Map();
    this.decisionCache = new Map();
  }

  /**
   * Analyze data and generate metrics
   */
  async analyze(data: any): Promise<AnalyticsMetric[]> {
    const metrics: AnalyticsMetric[] = [];

    // Determine data type and extract metrics
    if (Array.isArray(data)) {
      metrics.push(...this.analyzeArray(data));
    } else if (typeof data === 'object') {
      metrics.push(...this.analyzeObject(data));
    }

    // Store metrics
    metrics.forEach(metric => {
      this.storeMetric(metric);
    });

    return metrics;
  }

  /**
   * Analyze array data
   */
  private analyzeArray(data: any[]): AnalyticsMetric[] {
    const metrics: AnalyticsMetric[] = [];

    if (data.length === 0) return metrics;

    // Numeric analysis
    const numericValues = data.filter(v => typeof v === 'number');
    if (numericValues.length > 0) {
      metrics.push(
        this.createMetric('array_sum', this.sum(numericValues), 'count', MetricCategory.OPERATIONAL),
        this.createMetric('array_avg', this.average(numericValues), 'value', MetricCategory.OPERATIONAL),
        this.createMetric('array_min', this.min(numericValues), 'value', MetricCategory.OPERATIONAL),
        this.createMetric('array_max', this.max(numericValues), 'value', MetricCategory.OPERATIONAL),
        this.createMetric('array_std', this.standardDeviation(numericValues), 'value', MetricCategory.OPERATIONAL)
      );
    }

    metrics.push(
      this.createMetric('array_length', data.length, 'count', MetricCategory.OPERATIONAL)
    );

    return metrics;
  }

  /**
   * Analyze object data
   */
  private analyzeObject(data: Record<string, any>): AnalyticsMetric[] {
    const metrics: AnalyticsMetric[] = [];

    // Extract numeric values
    Object.entries(data).forEach(([key, value]) => {
      if (typeof value === 'number') {
        const category = this.categorizeMetric(key);
        metrics.push(this.createMetric(key, value, 'value', category));
      } else if (Array.isArray(value)) {
        const numericValues = value.filter(v => typeof v === 'number');
        if (numericValues.length > 0) {
          const category = this.categorizeMetric(key);
          metrics.push(
            this.createMetric(`${key}_avg`, this.average(numericValues), 'value', category)
          );
        }
      }
    });

    return metrics;
  }

  /**
   * Create a metric
   */
  private createMetric(
    name: string,
    value: number,
    unit: string,
    category: MetricCategory
  ): AnalyticsMetric {
    return {
      id: `metric-${name}-${Date.now()}`,
      name,
      value,
      unit,
      category,
      timestamp: new Date(),
    };
  }

  /**
   * Store metric and maintain history
   */
  private storeMetric(metric: AnalyticsMetric): void {
    this.metrics.set(metric.id, metric);

    if (!this.metricHistory.has(metric.name)) {
      this.metricHistory.set(metric.name, []);
    }

    const history = this.metricHistory.get(metric.name)!;
    history.push(metric);

    // Keep last 1000 data points
    if (history.length > 1000) {
      history.shift();
    }
  }

  /**
   * Categorize metric based on name
   */
  private categorizeMetric(name: string): MetricCategory {
    const lowerName = name.toLowerCase();

    if (lowerName.includes('revenue') || lowerName.includes('cost') || lowerName.includes('profit')) {
      return MetricCategory.FINANCIAL;
    }
    if (lowerName.includes('market') || lowerName.includes('competition')) {
      return MetricCategory.MARKET;
    }
    if (lowerName.includes('performance') || lowerName.includes('speed') || lowerName.includes('efficiency')) {
      return MetricCategory.PERFORMANCE;
    }
    if (lowerName.includes('strategy') || lowerName.includes('growth') || lowerName.includes('goal')) {
      return MetricCategory.STRATEGIC;
    }

    return MetricCategory.OPERATIONAL;
  }

  /**
   * Generate predictions for a metric
   */
  async predict(metricName: string, horizon: number = 12): Promise<Prediction[]> {
    const history = this.metricHistory.get(metricName);

    if (!history || history.length < 10) {
      throw new Error(`Insufficient data for metric: ${metricName}`);
    }

    const predictions: Prediction[] = [];

    // Use different forecasting methods
    const linearPredictions = this.linearForecast(history, horizon);
    const movingAvgPredictions = this.movingAverageForecast(history, horizon);
    const exponentialPredictions = this.exponentialSmoothingForecast(history, horizon);

    // Ensemble predictions
    for (let i = 0; i < horizon; i++) {
      const ensembleValue = (
        linearPredictions[i] * 0.3 +
        movingAvgPredictions[i] * 0.3 +
        exponentialPredictions[i] * 0.4
      );

      predictions.push({
        metric: metricName,
        value: ensembleValue,
        confidence: this.calculateConfidence(history, i),
        timeframe: `T+${i + 1}`,
        factors: this.identifyFactors(history),
      });
    }

    // Store forecast model
    const model: ForecastModel = {
      id: `forecast-${metricName}-${Date.now()}`,
      name: `${metricName} Forecast`,
      type: 'time-series',
      accuracy: this.calculateAccuracy(history),
      predictions,
      trainingData: history.slice(-100),
    };

    this.forecasts.set(model.id, model);

    return predictions;
  }

  /**
   * Linear regression forecast
   */
  private linearForecast(history: AnalyticsMetric[], horizon: number): number[] {
    const values = history.map(m => m.value);
    const n = values.length;

    // Calculate slope and intercept
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += values[i];
      sumXY += i * values[i];
      sumX2 += i * i;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Generate predictions
    const predictions: number[] = [];
    for (let i = 0; i < horizon; i++) {
      predictions.push(slope * (n + i) + intercept);
    }

    return predictions;
  }

  /**
   * Moving average forecast
   */
  private movingAverageForecast(history: AnalyticsMetric[], horizon: number): number[] {
    const values = history.map(m => m.value);
    const windowSize = Math.min(10, values.length);

    const lastValues = values.slice(-windowSize);
    const avg = this.average(lastValues);

    return new Array(horizon).fill(avg);
  }

  /**
   * Exponential smoothing forecast
   */
  private exponentialSmoothingForecast(history: AnalyticsMetric[], horizon: number): number[] {
    const values = history.map(m => m.value);
    const alpha = 0.3; // Smoothing factor

    let smoothed = values[0];
    for (let i = 1; i < values.length; i++) {
      smoothed = alpha * values[i] + (1 - alpha) * smoothed;
    }

    return new Array(horizon).fill(smoothed);
  }

  /**
   * Calculate forecast confidence
   */
  private calculateConfidence(history: AnalyticsMetric[], horizon: number): number {
    const baseConfidence = 0.9;
    const decayRate = 0.05;

    // Confidence decreases with horizon
    const confidence = baseConfidence * Math.exp(-decayRate * horizon);

    // Adjust based on data quality
    const variance = this.variance(history.map(m => m.value));
    const variancePenalty = Math.min(0.2, variance / 1000);

    return Math.max(0.3, confidence - variancePenalty);
  }

  /**
   * Identify factors affecting the metric
   */
  private identifyFactors(history: AnalyticsMetric[]): string[] {
    const factors: string[] = ['historical trends'];

    const values = history.map(m => m.value);

    // Detect trend
    const trend = this.detectTrend(values);
    if (trend !== 'stable') {
      factors.push(`${trend} trend`);
    }

    // Detect seasonality
    if (this.detectSeasonality(values)) {
      factors.push('seasonal patterns');
    }

    // Detect volatility
    const volatility = this.standardDeviation(values) / this.average(values);
    if (volatility > 0.2) {
      factors.push('high volatility');
    }

    return factors;
  }

  /**
   * Detect trend direction
   */
  private detectTrend(values: number[]): 'increasing' | 'decreasing' | 'stable' {
    if (values.length < 2) return 'stable';

    const firstHalf = values.slice(0, Math.floor(values.length / 2));
    const secondHalf = values.slice(Math.floor(values.length / 2));

    const firstAvg = this.average(firstHalf);
    const secondAvg = this.average(secondHalf);

    const change = (secondAvg - firstAvg) / firstAvg;

    if (change > 0.1) return 'increasing';
    if (change < -0.1) return 'decreasing';
    return 'stable';
  }

  /**
   * Detect seasonality
   */
  private detectSeasonality(values: number[]): boolean {
    if (values.length < 12) return false;

    // Simple autocorrelation check
    const period = 12;
    let correlation = 0;

    for (let i = 0; i < values.length - period; i++) {
      correlation += (values[i] - this.average(values)) * (values[i + period] - this.average(values));
    }

    return Math.abs(correlation) > 0.5;
  }

  /**
   * Calculate forecast accuracy
   */
  private calculateAccuracy(history: AnalyticsMetric[]): number {
    // Use MAPE (Mean Absolute Percentage Error)
    // For now, return a default value
    return 0.85;
  }

  /**
   * Provide decision support
   */
  async recommend(scenario: string): Promise<DecisionSupport> {
    // Check cache
    if (this.decisionCache.has(scenario)) {
      return this.decisionCache.get(scenario)!;
    }

    // Generate decision options
    const options = await this.generateOptions(scenario);

    // Score options
    const scoredOptions = options.map(opt => ({
      ...opt,
      score: this.scoreOption(opt),
    }));

    // Sort by score
    scoredOptions.sort((a, b) => b.score - a.score);

    // Generate recommendation
    const best = scoredOptions[0];
    const reasoning = this.generateReasoning(best, scoredOptions);

    // Identify risks
    const risks = this.identifyRisks(best);

    const decision: DecisionSupport = {
      scenario,
      options: scoredOptions,
      recommendation: best.name,
      reasoning,
      confidence: this.calculateDecisionConfidence(scoredOptions),
      risks,
    };

    // Cache decision
    this.decisionCache.set(scenario, decision);

    return decision;
  }

  /**
   * Generate decision options
   */
  private async generateOptions(scenario: string): Promise<DecisionOption[]> {
    // This would integrate with AI agents in production
    // For now, generate template options

    return [
      {
        id: 'option-1',
        name: 'Aggressive Growth Strategy',
        pros: [
          'High potential returns',
          'Market leadership opportunity',
          'Competitive advantage',
        ],
        cons: [
          'Higher risk',
          'Increased capital requirements',
          'Longer payback period',
        ],
        score: 0,
        expectedOutcome: 'Rapid expansion with calculated risks',
      },
      {
        id: 'option-2',
        name: 'Conservative Approach',
        pros: [
          'Lower risk',
          'Stable growth',
          'Predictable outcomes',
        ],
        cons: [
          'Slower growth',
          'May miss opportunities',
          'Competition may gain advantage',
        ],
        score: 0,
        expectedOutcome: 'Steady, sustainable growth',
      },
      {
        id: 'option-3',
        name: 'Balanced Strategy',
        pros: [
          'Moderate risk/reward',
          'Flexibility to adapt',
          'Diversified approach',
        ],
        cons: [
          'May not maximize any single metric',
          'Requires careful monitoring',
        ],
        score: 0,
        expectedOutcome: 'Optimal risk-adjusted returns',
      },
    ];
  }

  /**
   * Score a decision option
   */
  private scoreOption(option: DecisionOption): number {
    let score = 0;

    // Weigh pros and cons
    score += option.pros.length * 10;
    score -= option.cons.length * 5;

    // Add random variation (in production, use real analysis)
    score += Math.random() * 20;

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Generate reasoning for recommendation
   */
  private generateReasoning(best: DecisionOption, all: DecisionOption[]): string[] {
    return [
      `${best.name} scores highest with ${best.score.toFixed(1)} points`,
      `Primary advantages: ${best.pros.slice(0, 2).join(', ')}`,
      `Expected outcome: ${best.expectedOutcome}`,
      `Risk assessment completed with ${all.length} alternatives evaluated`,
    ];
  }

  /**
   * Identify risks
   */
  private identifyRisks(option: DecisionOption): Risk[] {
    const risks: Risk[] = [];

    option.cons.forEach(con => {
      risks.push({
        type: con,
        severity: this.assessRiskSeverity(con),
        probability: Math.random() * 0.5 + 0.3, // 30-80%
        mitigation: `Monitor and adjust based on ${con.toLowerCase()}`,
      });
    });

    return risks;
  }

  /**
   * Assess risk severity
   */
  private assessRiskSeverity(risk: string): 'low' | 'medium' | 'high' | 'critical' {
    const highRiskKeywords = ['capital', 'loss', 'failure', 'critical'];
    const mediumRiskKeywords = ['delay', 'cost', 'time'];

    const lowerRisk = risk.toLowerCase();

    if (highRiskKeywords.some(k => lowerRisk.includes(k))) {
      return 'high';
    }
    if (mediumRiskKeywords.some(k => lowerRisk.includes(k))) {
      return 'medium';
    }

    return 'low';
  }

  /**
   * Calculate decision confidence
   */
  private calculateDecisionConfidence(options: DecisionOption[]): number {
    if (options.length === 0) return 0;

    const scoreRange = this.max(options.map(o => o.score)) - this.min(options.map(o => o.score));

    // Higher confidence when there's clear differentiation
    return Math.min(0.95, 0.6 + (scoreRange / 200));
  }

  // ============================================
  // Statistical Helper Functions
  // ============================================

  private sum(values: number[]): number {
    return values.reduce((sum, v) => sum + v, 0);
  }

  private average(values: number[]): number {
    if (values.length === 0) return 0;
    return this.sum(values) / values.length;
  }

  private min(values: number[]): number {
    return Math.min(...values);
  }

  private max(values: number[]): number {
    return Math.max(...values);
  }

  private variance(values: number[]): number {
    const avg = this.average(values);
    const squaredDiffs = values.map(v => Math.pow(v - avg, 2));
    return this.average(squaredDiffs);
  }

  private standardDeviation(values: number[]): number {
    return Math.sqrt(this.variance(values));
  }

  /**
   * Get intelligence engine statistics
   */
  getStats() {
    return {
      totalMetrics: this.metrics.size,
      activeForecasts: this.forecasts.size,
      cachedDecisions: this.decisionCache.size,
      metricsByCategory: this.getMetricsByCategory(),
      forecastAccuracy: this.getAverageAccuracy(),
    };
  }

  /**
   * Get metrics by category
   */
  private getMetricsByCategory(): Record<string, number> {
    const counts: Record<string, number> = {};

    this.metrics.forEach(metric => {
      counts[metric.category] = (counts[metric.category] || 0) + 1;
    });

    return counts;
  }

  /**
   * Get average forecast accuracy
   */
  private getAverageAccuracy(): number {
    if (this.forecasts.size === 0) return 0;

    const accuracies = Array.from(this.forecasts.values()).map(f => f.accuracy);
    return this.average(accuracies);
  }
}

// Export singleton instance
export const intelligenceEngine = new SovereignIntelligenceEngine();
