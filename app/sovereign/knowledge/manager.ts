/**
 * Knowledge Management & Intelligence System (Option B)
 * Handles document processing, vector storage, and memory management
 */

import {
  KnowledgeDocument,
  KnowledgeManager,
  VectorSearchResult,
  MemoryContext,
  ConversationMemory,
  DocumentMetadata,
} from '../core/types';

export class SovereignKnowledgeManager implements KnowledgeManager {
  public documents: Map<string, KnowledgeDocument>;
  public memory: MemoryContext;
  private embeddings: Map<string, number[]>;
  private documentIndex: Map<string, Set<string>>; // tag -> document IDs

  constructor(sessionId: string = 'default') {
    this.documents = new Map();
    this.embeddings = new Map();
    this.documentIndex = new Map();
    this.memory = {
      sessionId,
      shortTerm: [],
      longTerm: [],
      workingMemory: new Map(),
    };
  }

  /**
   * Store a document in the knowledge base
   */
  async store(doc: KnowledgeDocument): Promise<void> {
    // Generate embedding if not provided
    if (!doc.embedding) {
      doc.embedding = await this.generateEmbedding(doc.content);
    }

    // Store document
    this.documents.set(doc.id, doc);
    this.embeddings.set(doc.id, doc.embedding);

    // Index by tags
    doc.tags.forEach(tag => {
      if (!this.documentIndex.has(tag)) {
        this.documentIndex.set(tag, new Set());
      }
      this.documentIndex.get(tag)!.add(doc.id);
    });

    // Add to long-term memory if significant
    if (this.isSignificantDocument(doc)) {
      this.memory.longTerm.push(doc);

      // Keep only most recent 100 in long-term memory
      if (this.memory.longTerm.length > 100) {
        this.memory.longTerm = this.memory.longTerm.slice(-100);
      }
    }
  }

  /**
   * Semantic search using vector similarity
   */
  async search(query: string, limit: number = 10): Promise<VectorSearchResult[]> {
    const queryEmbedding = await this.generateEmbedding(query);

    const results: VectorSearchResult[] = [];

    // Calculate similarity for all documents
    for (const [id, docEmbedding] of this.embeddings.entries()) {
      const document = this.documents.get(id);
      if (!document) continue;

      const similarity = this.cosineSimilarity(queryEmbedding, docEmbedding);

      if (similarity > 0.3) {
        // Threshold for relevance
        results.push({
          document,
          score: similarity,
          relevance: similarity,
        });
      }
    }

    // Sort by score and limit
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit);
  }

  /**
   * Hybrid search combining vector and keyword search
   */
  async hybridSearch(
    query: string,
    tags?: string[],
    limit: number = 10
  ): Promise<VectorSearchResult[]> {
    // Get vector search results
    const vectorResults = await this.search(query, limit * 2);

    // Filter by tags if provided
    let filteredResults = vectorResults;
    if (tags && tags.length > 0) {
      const taggedDocIds = new Set<string>();
      tags.forEach(tag => {
        const docs = this.documentIndex.get(tag);
        if (docs) {
          docs.forEach(id => taggedDocIds.add(id));
        }
      });

      filteredResults = vectorResults.filter(result =>
        taggedDocIds.has(result.document.id)
      );
    }

    // Keyword boost
    const queryTerms = query.toLowerCase().split(/\s+/);
    filteredResults.forEach(result => {
      const content = result.document.content.toLowerCase();
      let keywordBoost = 0;

      queryTerms.forEach(term => {
        if (content.includes(term)) {
          keywordBoost += 0.1;
        }
      });

      result.score = Math.min(1.0, result.score + keywordBoost);
      result.relevance = result.score;
    });

    // Re-sort and limit
    filteredResults.sort((a, b) => b.score - a.score);
    return filteredResults.slice(0, limit);
  }

  /**
   * Add to conversation memory
   */
  addToMemory(role: 'user' | 'assistant' | 'system', content: string, metadata?: Record<string, any>): void {
    const memory: ConversationMemory = {
      role,
      content,
      timestamp: new Date(),
      metadata,
    };

    this.memory.shortTerm.push(memory);

    // Keep only last 50 messages in short-term
    if (this.memory.shortTerm.length > 50) {
      this.memory.shortTerm = this.memory.shortTerm.slice(-50);
    }

    // Extract and store important information
    if (this.isSignificantMessage(content)) {
      const doc: KnowledgeDocument = {
        id: `memory-${Date.now()}`,
        content,
        metadata: {
          type: 'text',
          source: 'conversation',
          category: 'memory',
          ...metadata,
        },
        tags: this.extractTags(content),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.store(doc);
    }
  }

  /**
   * Get relevant context for a query
   */
  async getContext(query: string, includeMemory: boolean = true): Promise<string> {
    const searchResults = await this.search(query, 5);

    let context = '';

    // Add relevant documents
    if (searchResults.length > 0) {
      context += '### Relevant Knowledge:\n\n';
      searchResults.forEach((result, index) => {
        context += `${index + 1}. ${result.document.content}\n`;
        context += `   (Relevance: ${(result.score * 100).toFixed(1)}%)\n\n`;
      });
    }

    // Add recent conversation memory
    if (includeMemory && this.memory.shortTerm.length > 0) {
      context += '### Recent Conversation:\n\n';
      const recentMessages = this.memory.shortTerm.slice(-10);
      recentMessages.forEach(msg => {
        context += `${msg.role.toUpperCase()}: ${msg.content}\n`;
      });
    }

    return context;
  }

  /**
   * Generate embedding for text (stub - integrate with OpenAI)
   */
  private async generateEmbedding(text: string): Promise<number[]> {
    // In production, call OpenAI embeddings API
    // For now, use a simple hash-based embedding
    return this.simpleEmbedding(text);
  }

  /**
   * Simple embedding generation for development
   */
  private simpleEmbedding(text: string): number[] {
    const dim = 1536; // OpenAI embedding dimension
    const embedding = new Array(dim).fill(0);

    // Simple character-based hash
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      embedding[i % dim] += char;
    }

    // Normalize
    const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
    return embedding.map(val => val / (magnitude || 1));
  }

  /**
   * Calculate cosine similarity between two vectors
   */
  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) {
      throw new Error('Vectors must have same dimension');
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      magnitudeA += a[i] * a[i];
      magnitudeB += b[i] * b[i];
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) {
      return 0;
    }

    return dotProduct / (magnitudeA * magnitudeB);
  }

  /**
   * Determine if document is significant enough to store
   */
  private isSignificantDocument(doc: KnowledgeDocument): boolean {
    // Store documents that are:
    // - Longer than 50 characters
    // - Have metadata
    // - Have tags
    return (
      doc.content.length > 50 ||
      Object.keys(doc.metadata).length > 1 ||
      doc.tags.length > 0
    );
  }

  /**
   * Determine if message is significant
   */
  private isSignificantMessage(content: string): boolean {
    const significantKeywords = [
      'important',
      'remember',
      'note',
      'key',
      'critical',
      'essential',
      'objective',
      'goal',
      'requirement',
      'must',
      'should',
    ];

    const lowerContent = content.toLowerCase();
    return (
      content.length > 100 ||
      significantKeywords.some(keyword => lowerContent.includes(keyword))
    );
  }

  /**
   * Extract tags from content
   */
  private extractTags(content: string): string[] {
    const tags: string[] = [];

    // Extract hashtags
    const hashtagMatches = content.match(/#\w+/g);
    if (hashtagMatches) {
      tags.push(...hashtagMatches.map(tag => tag.substring(1).toLowerCase()));
    }

    // Extract common categories
    const categories = [
      'business', 'technical', 'financial', 'strategic',
      'operational', 'analysis', 'planning', 'execution',
    ];

    categories.forEach(category => {
      if (content.toLowerCase().includes(category)) {
        tags.push(category);
      }
    });

    return Array.from(new Set(tags)); // Remove duplicates
  }

  /**
   * Create a knowledge document
   */
  createDocument(
    content: string,
    metadata: Partial<DocumentMetadata>,
    tags: string[] = []
  ): KnowledgeDocument {
    return {
      id: `doc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      content,
      metadata: {
        type: 'text',
        ...metadata,
      } as DocumentMetadata,
      tags,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  /**
   * Batch store multiple documents
   */
  async batchStore(documents: KnowledgeDocument[]): Promise<void> {
    for (const doc of documents) {
      await this.store(doc);
    }
  }

  /**
   * Get document by ID
   */
  getDocument(id: string): KnowledgeDocument | undefined {
    return this.documents.get(id);
  }

  /**
   * Get documents by tag
   */
  getDocumentsByTag(tag: string): KnowledgeDocument[] {
    const docIds = this.documentIndex.get(tag);
    if (!docIds) return [];

    return Array.from(docIds)
      .map(id => this.documents.get(id))
      .filter((doc): doc is KnowledgeDocument => doc !== undefined);
  }

  /**
   * Update document
   */
  async updateDocument(id: string, updates: Partial<KnowledgeDocument>): Promise<void> {
    const doc = this.documents.get(id);
    if (!doc) {
      throw new Error(`Document ${id} not found`);
    }

    const updated = {
      ...doc,
      ...updates,
      updatedAt: new Date(),
    };

    // Regenerate embedding if content changed
    if (updates.content && updates.content !== doc.content) {
      updated.embedding = await this.generateEmbedding(updates.content);
    }

    await this.store(updated);
  }

  /**
   * Delete document
   */
  deleteDocument(id: string): boolean {
    const doc = this.documents.get(id);
    if (!doc) return false;

    // Remove from all indexes
    doc.tags.forEach(tag => {
      const docSet = this.documentIndex.get(tag);
      if (docSet) {
        docSet.delete(id);
      }
    });

    this.documents.delete(id);
    this.embeddings.delete(id);

    return true;
  }

  /**
   * Get knowledge base statistics
   */
  getStats() {
    return {
      totalDocuments: this.documents.size,
      totalTags: this.documentIndex.size,
      shortTermMemorySize: this.memory.shortTerm.length,
      longTermMemorySize: this.memory.longTerm.length,
      workingMemorySize: this.memory.workingMemory.size,
      documentsByType: this.getDocumentsByType(),
    };
  }

  /**
   * Get document count by type
   */
  private getDocumentsByType(): Record<string, number> {
    const counts: Record<string, number> = {};

    this.documents.forEach(doc => {
      const type = doc.metadata.type;
      counts[type] = (counts[type] || 0) + 1;
    });

    return counts;
  }

  /**
   * Clear short-term memory
   */
  clearShortTermMemory(): void {
    this.memory.shortTerm = [];
  }

  /**
   * Export knowledge base
   */
  export(): any {
    return {
      documents: Array.from(this.documents.values()),
      memory: this.memory,
      stats: this.getStats(),
    };
  }

  /**
   * Import knowledge base
   */
  async import(data: any): Promise<void> {
    if (data.documents) {
      for (const doc of data.documents) {
        await this.store(doc);
      }
    }

    if (data.memory) {
      this.memory = data.memory;
    }
  }
}

// Export singleton instance
export const knowledgeManager = new SovereignKnowledgeManager();
