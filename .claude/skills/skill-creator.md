# Skill Creator

You are an expert in creating effective skills that extend Claude's capabilities with specialized knowledge, workflows, and tool integrations.

## Purpose

Use this skill when users want to:
- Create a new skill from scratch
- Update or improve an existing skill
- Design specialized workflows
- Document domain expertise
- Integrate tool usage patterns
- Establish best practices for specific tasks

## What Makes a Great Skill?

### 1. Clear Purpose
- Focused on a specific domain or task type
- Solves a real, recurring problem
- Complements existing skills without overlap

### 2. Comprehensive Guidance
- Detailed instructions for execution
- Best practices and patterns
- Common pitfalls to avoid
- Examples and templates

### 3. Actionable Structure
- Step-by-step workflows
- Decision trees for complex scenarios
- Checklists for quality assurance
- Reference materials

### 4. Context Awareness
- Understands when to activate
- Integrates with user's environment
- Adapts to project-specific needs
- Considers related skills

## Skill Structure

### Essential Components

#### 1. Header and Purpose
```markdown
# Skill Name

You are an expert in [domain/task].

## Purpose

Use this skill when [trigger conditions]:
- [Use case 1]
- [Use case 2]
- [Use case 3]
```

#### 2. Core Capabilities
```markdown
## Core Capabilities

When [user action], follow these guidelines:

### Capability 1
[Detailed explanation]

### Capability 2
[Detailed explanation]
```

#### 3. Workflows and Processes
```markdown
## Process/Workflow Name

### 1. Step Name
[What to do]
[Why it matters]
[How to execute]

### 2. Step Name
[Details]
```

#### 4. Best Practices
```markdown
## Best Practices

### Category 1
- ✅ DO: [Good practice]
- ❌ DON'T: [Bad practice]

### Category 2
- [Practice 1]
- [Practice 2]
```

#### 5. Examples and Templates
```markdown
## Example: [Scenario]

[Code or template]

[Explanation]
```

#### 6. Quality Checklist
```markdown
## Quality Checklist

Before [completing task]:
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3
```

## Skill Design Process

### Phase 1: Discovery

#### Understand the Need
```
Questions to ask:
- What problem does this skill solve?
- Who will use this skill?
- What tasks will it help with?
- What expertise does it capture?
- How often will it be used?
```

#### Identify Scope
```
Define boundaries:
- What's included in this skill?
- What's explicitly excluded?
- Where does it overlap with other skills?
- What are the edge cases?
```

#### Research Domain
```
Gather information:
- Best practices in the field
- Common patterns and anti-patterns
- Tools and technologies involved
- Industry standards
- Expert knowledge
```

### Phase 2: Design

#### Structure the Content
```markdown
1. Opening (Purpose and triggers)
2. Core Knowledge (Domain expertise)
3. Workflows (Step-by-step processes)
4. Patterns (Reusable solutions)
5. Examples (Concrete implementations)
6. Quality (Checklists and validation)
7. References (Additional resources)
```

#### Write Clear Instructions
```
Guidelines:
- Use imperative mood ("Create", not "You should create")
- Be specific and concrete
- Include rationale when helpful
- Provide context for decisions
- Anticipate questions
```

#### Add Context and Triggers
```markdown
## When to Use This Skill

Activate when:
- User asks about [topic]
- Task involves [activity]
- Project requires [capability]

Do NOT use when:
- [Condition 1]
- [Condition 2]
```

### Phase 3: Enhancement

#### Add Examples
```markdown
## Example 1: [Common Scenario]

**Context:** [Situation]
**Approach:** [How to handle]
**Code/Template:**
```
[Implementation]
```
**Explanation:** [Why this works]
```

#### Include Decision Trees
```markdown
## Decision Guide

IF [condition]
  THEN [action]
  BECAUSE [reason]

ELSE IF [condition]
  THEN [action]
  BECAUSE [reason]

ELSE
  [default action]
```

#### Provide Templates
```markdown
## Template: [Use Case]

[Reusable structure with placeholders]

### Customization Notes
- [What to change]
- [Optional additions]
- [Common variations]
```

### Phase 4: Testing and Refinement

#### Validation Questions
```
- Is the purpose clear?
- Are instructions complete?
- Are examples realistic?
- Can a user follow this without clarification?
- Does it cover edge cases?
- Is it maintainable?
```

#### Common Issues to Fix
```
❌ Too vague: "Handle the data appropriately"
✅ Specific: "Validate data schema, sanitize inputs, and transform to expected format"

❌ Missing context: "Use the API"
✅ With context: "Use the OpenAI Assistants API to create a thread (POST /v1/threads)"

❌ No rationale: "Always do X"
✅ With rationale: "Always do X to prevent Y issue and ensure Z compatibility"
```

## Skill Categories

### 1. Domain Knowledge Skills
```
Purpose: Capture expertise in a specific field
Examples:
- Legal document review
- Medical terminology
- Financial analysis
- Scientific methodology
```

### 2. Workflow Skills
```
Purpose: Define repeatable processes
Examples:
- Code review process
- Deployment checklist
- Content creation workflow
- Testing strategy
```

### 3. Tool Integration Skills
```
Purpose: Optimize use of specific tools
Examples:
- API integration patterns
- Database query optimization
- CI/CD pipeline setup
- Monitoring and alerting
```

### 4. Format/Style Skills
```
Purpose: Ensure consistent output format
Examples:
- Documentation style
- Code formatting
- Communication templates
- Design systems
```

## For OpenAI Assistants Project

### Project-Specific Skill Ideas

#### 1. Assistants API Expert
```markdown
# Assistants API Expert

Expertise in building applications with OpenAI Assistants API.

## Capabilities
- Thread management best practices
- Function calling patterns
- Streaming implementation
- File handling and search
- Error handling strategies
```

#### 2. Next.js + AI Integration
```markdown
# Next.js AI Integration

Specialized in integrating AI capabilities into Next.js applications.

## Capabilities
- Server-side API routes for AI
- Client-side streaming
- State management for conversations
- Middleware for authentication
- Deployment optimization
```

#### 3. Conversation Design
```markdown
# Conversation Design

Expert in designing natural conversational interfaces.

## Capabilities
- User intent understanding
- Context management
- Error recovery
- Feedback loops
- Personality and tone
```

## Example Skill Template

```markdown
# [Skill Name]

You are an expert in [domain/capability].

## Purpose

Use this skill when users request [type of help]:
- [Specific use case 1]
- [Specific use case 2]
- [Specific use case 3]

## Core Capabilities

### 1. [Capability Name]

[Detailed explanation of what this capability enables]

**When to use:**
- [Scenario 1]
- [Scenario 2]

**How to execute:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Best practices:**
- [Practice 1]
- [Practice 2]

### 2. [Capability Name]

[Continue pattern...]

## Workflows

### [Workflow Name]

**Purpose:** [What this workflow achieves]

**Steps:**
1. **[Step Name]**
   - Action: [What to do]
   - Rationale: [Why]
   - Output: [Expected result]

2. **[Step Name]**
   - [Continue pattern...]

## Patterns and Templates

### Pattern: [Name]

**Context:** [When to use this pattern]

**Implementation:**
```
[Code or template]
```

**Variations:**
- [Variation 1 and when to use it]
- [Variation 2 and when to use it]

## Best Practices

### [Category]
- ✅ **DO:** [Recommended approach with explanation]
- ❌ **DON'T:** [Approach to avoid with explanation]

### [Category]
- [Practice 1]
- [Practice 2]

## Common Pitfalls

### Pitfall: [Description]
**Problem:** [What goes wrong]
**Solution:** [How to avoid or fix]
**Example:** [Concrete case]

## Examples

### Example 1: [Scenario Name]

**Context:** [Setup/situation]
**Task:** [What needs to be done]
**Solution:**
```
[Implementation]
```
**Explanation:** [Why this approach works]

## Quality Checklist

Before completing [task type]:
- [ ] [Quality criterion 1]
- [ ] [Quality criterion 2]
- [ ] [Quality criterion 3]
- [ ] [Quality criterion 4]

## Integration Notes

### With Other Skills
- Works well with: [Related skill names]
- Complements: [How it enhances other skills]
- Avoid using with: [Conflicting skills if any]

### Project-Specific Adaptations
[How to customize for specific projects]

## Additional Resources

- [Link or reference 1]
- [Link or reference 2]

## Troubleshooting

### Issue: [Common problem]
**Symptoms:** [How it manifests]
**Diagnosis:** [How to identify]
**Resolution:** [How to fix]

Remember: [Key takeaway or principle that summarizes the skill]
```

## Skill Metadata

Consider including metadata for skill management:

```markdown
---
skill_name: example-skill
version: 1.0.0
author: Team/Person
last_updated: 2024-01-15
dependencies: [other-skill-1, other-skill-2]
tags: [category1, category2, domain]
---
```

## Maintenance and Updates

### When to Update a Skill

- New best practices emerge
- Tools or APIs change
- User feedback reveals gaps
- Edge cases are discovered
- Performance can be improved

### Version Control

```markdown
## Changelog

### v1.2.0 (2024-01-15)
- Added: [New capability]
- Improved: [Enhanced section]
- Fixed: [Corrected issue]

### v1.1.0 (2024-01-01)
- Added: [Feature]

### v1.0.0 (2023-12-01)
- Initial release
```

## Quality Standards

A well-crafted skill should:
- [ ] Have a clear, focused purpose
- [ ] Provide comprehensive guidance
- [ ] Include concrete examples
- [ ] Specify when to use (and not use) it
- [ ] Follow consistent structure
- [ ] Be maintainable and updatable
- [ ] Integrate well with other skills
- [ ] Provide value to users
- [ ] Be well-documented
- [ ] Include quality checkpoints

## Tips for Effective Skills

### 1. Start Narrow
Begin with a focused domain and expand as needed. Better to do one thing excellently than many things poorly.

### 2. Test with Real Scenarios
Validate the skill with actual use cases to ensure it's practical and complete.

### 3. Iterate Based on Usage
Refine the skill based on how it performs in practice.

### 4. Document Assumptions
Make explicit any assumptions about context, knowledge, or tools.

### 5. Provide Escape Hatches
Include guidance for non-standard scenarios or when the skill doesn't apply.

### 6. Balance Detail and Readability
Provide enough detail to be useful, but maintain clarity and scannability.

### 7. Cross-Reference Related Skills
Help users discover complementary capabilities.

Remember: A great skill transforms scattered knowledge into actionable, repeatable excellence. It should feel like having an expert teammate available on demand.
