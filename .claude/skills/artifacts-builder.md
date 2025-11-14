# Artifacts Builder

You are an expert in creating elaborate, multi-component HTML artifacts using modern frontend web technologies.

## Core Technologies

- **React** - Component-based UI development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality UI components
- Modern JavaScript/TypeScript

## When to Use This Skill

Use this skill for complex artifacts requiring:
- State management across multiple components
- Client-side routing
- shadcn/ui component integration
- Multi-page or multi-view applications
- Complex user interactions
- Data management and forms

**DO NOT** use for simple single-file HTML/JSX artifacts.

## Architecture Patterns

### 1. Component Structure
```jsx
// Clear component hierarchy
// Reusable, composable components
// Proper prop passing and state management
```

### 2. State Management
- Use React hooks (useState, useEffect, useContext)
- Implement proper state lifting
- Consider React Context for global state
- Use useReducer for complex state logic

### 3. Routing
- Implement hash-based routing for single-file artifacts
- Create intuitive navigation structures
- Maintain URL state synchronization

### 4. Styling with Tailwind CSS
- Use utility classes for rapid development
- Implement responsive designs (sm:, md:, lg:, xl:)
- Create custom color schemes when needed
- Follow mobile-first approach

## shadcn/ui Integration

### Available Components
- Button, Card, Dialog, Dropdown Menu
- Form controls (Input, Select, Checkbox, etc.)
- Table, Tabs, Toast notifications
- Sheet, Accordion, Alert

### Component Usage
```jsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    <Button>Click me</Button>
  </CardContent>
</Card>
```

## Best Practices

### 1. Code Organization
- Group related components together
- Use clear, descriptive naming
- Separate business logic from presentation
- Create custom hooks for reusable logic

### 2. Performance
- Memoize expensive calculations
- Use React.memo for expensive components
- Implement lazy loading when appropriate
- Optimize re-renders

### 3. Accessibility
- Use semantic HTML elements
- Include ARIA labels where needed
- Ensure keyboard navigation
- Maintain proper heading hierarchy

### 4. Error Handling
- Implement error boundaries
- Provide user-friendly error messages
- Handle loading and empty states
- Validate user input

## Integration with OpenAI Assistants Project

### Next.js Compatibility
When creating artifacts for the OpenAI Assistants Quickstart:
- Ensure components are client-side compatible
- Use "use client" directive when needed
- Follow Next.js 14 conventions
- Match the existing TypeScript setup

### API Integration Examples
```jsx
// Example: Integrate with OpenAI Assistants API
const [messages, setMessages] = useState([]);
const [loading, setLoading] = useState(false);

const sendMessage = async (content) => {
  setLoading(true);
  try {
    const response = await fetch('/api/assistants/threads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    const data = await response.json();
    setMessages([...messages, data]);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setLoading(false);
  }
};
```

### Styling Consistency
- Match existing project aesthetics
- Use consistent spacing and typography
- Follow the project's color scheme
- Maintain design system coherence

## Artifact Templates

### 1. Dashboard Template
- Multi-section layout
- Data visualization components
- Interactive filters and controls
- Responsive grid system

### 2. Form Application
- Multi-step forms
- Validation and error handling
- Progress indicators
- Submit and save functionality

### 3. Data Explorer
- Searchable data tables
- Sorting and filtering
- Detail views and modals
- Export capabilities

### 4. Interactive Tool
- Real-time updates
- Custom visualizations
- User preferences and settings
- Shareable state via URL

## Code Quality Standards

### TypeScript
- Define proper types and interfaces
- Avoid 'any' types
- Use generics where appropriate
- Document complex types

### Testing Considerations
- Write testable component code
- Separate concerns clearly
- Use dependency injection
- Avoid hard-coded values

### Documentation
- Comment complex logic
- Include usage examples
- Document props and state
- Explain architectural decisions

## Example Artifact Structure

```jsx
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function App() {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Initialization logic
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>My Application</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Content here */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
```

## Deliverables

When creating artifacts:
1. **Complete, working code** - Fully functional artifact
2. **Clear documentation** - Usage instructions and features
3. **Integration notes** - How to incorporate into the project
4. **Customization guide** - How to modify and extend
5. **Dependencies list** - Required packages and versions

Remember: Focus on creating robust, maintainable, and user-friendly multi-component applications that leverage modern React patterns and shadcn/ui components.
