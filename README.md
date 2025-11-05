# Context-Aware UX Review Plugin

A Figma plugin that provides AI-powered UX reviews with context awareness, supporting multiple LLM providers and comprehensive analysis types.

## Features

- **Context-Aware Analysis**: Capture project context including personas, domain, geography, and goals
- **Multiple Review Types**: Heuristics, Cognitive Walkthrough, Accessibility, Microcopy, Hierarchy, Forms, Trust, and I18n
- **AI-Powered**: Support for OpenAI, Anthropic, and local LLM providers
- **Visual Annotations**: Duplicate frames with color-coded annotations based on severity
- **Report Generation**: Export detailed Markdown reports with findings and recommendations
- **Scoring System**: Weighted scoring (0-100) across multiple UX dimensions

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the project root:

```env
# LLM Provider (openai, anthropic, local)
VITE_LLM_PROVIDER=openai

# API Configuration
VITE_API_BASE=https://api.openai.com/v1
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key
```

### 3. Build the Plugin

```bash
npm run build
```

### 4. Load in Figma

1. Open Figma Desktop App
2. Go to Plugins → Development → Import plugin from manifest
3. Select the `manifest.json` file from this project
4. The plugin will appear in your plugins list

## Usage

### 1. Set Project Context

- **Project Name**: Name your project
- **Domain**: Select from SaaS, Fintech, Health, Commerce, Education, or Other
- **Geography**: Choose target region (Global, US, EU, India, etc.)
- **Personas**: Define user personas with goals and pain points
- **Primary Tasks**: List key user tasks
- **Success Criteria**: Define what success looks like
- **PRD Upload**: Optional product requirements document

### 2. Select Review Types

Choose from available review types:
- **Heuristics**: Nielsen's usability heuristics
- **Cognitive Walkthrough**: Task completion analysis
- **Accessibility**: WCAG compliance checks
- **Microcopy**: Text clarity and tone analysis
- **Hierarchy & Density**: Visual structure analysis
- **Forms**: Form usability patterns
- **Trust**: Security and credibility indicators
- **Internationalization**: Cultural considerations

### 3. Analyze Frames

1. Select frames in Figma
2. Click "Analyze Selected Frames"
3. Review the generated score and findings

### 4. Create Annotations

- Click "Create Annotated Frame" to duplicate selected frames
- Annotations are color-coded by severity:
  - 🔴 High severity (red)
  - 🟡 Medium severity (yellow)
  - 🟢 Low severity (green)

### 5. Export Reports

- Click "Export Report" to download a Markdown file
- Reports include score breakdown, findings, and recommendations

## Architecture

### Project Structure

```
figma-plugin/
├── src/
│   ├── code.ts                 # Plugin controller (Figma side)
│   ├── ui.html                 # UI entry point
│   ├── ui/
│   │   ├── main.tsx            # React entry
│   │   ├── App.tsx             # Main app component
│   │   ├── store.ts            # Zustand state management
│   │   ├── components/         # React components
│   │   └── lib/                # Utilities and adapters
│   └── manifest.json           # Plugin manifest
├── dist/                       # Built files
└── package.json
```

### Key Components

- **LLM Adapters**: Pluggable interface for different AI providers
- **Scoring System**: Weighted scoring across UX dimensions
- **Analysis Pipeline**: Context-aware prompt engineering
- **Annotation System**: Visual feedback in Figma
- **Report Generator**: Markdown export functionality

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run typecheck`: Run TypeScript checks
- `npm run fmt`: Format code with Prettier

### Adding New Review Types

1. Add the review type to `schema.ts`
2. Update the review types array in `ReviewPicker.tsx`
3. Add corresponding prompts in `analysis.ts`
4. Update scoring weights in `scoring.ts`

### Adding New LLM Providers

1. Create a new adapter in `src/ui/lib/adapters/`
2. Implement the `LLM` interface
3. Add provider selection logic in `llm.ts`
4. Update environment variables

## API Reference

### LLM Adapter Interface

```typescript
interface LLM {
  name: string;
  complete(params: LLMParams): Promise<string>;
}

interface LLMParams {
  system: string;
  user: string;
  maxTokens?: number;
}
```

### Analysis Request

```typescript
interface AnalysisRequest {
  context: ProjectContext;
  selectionSummary: SelectionSummary[];
  requestedReviews: ReviewType[];
  prdSummary?: string;
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions:
1. Check the GitHub Issues
2. Create a new issue with detailed description
3. Include Figma version and plugin version

## Roadmap

- [ ] Multi-frame flow analysis
- [ ] Team presets and templates
- [ ] Benchmark comparisons
- [ ] Advanced accessibility checks
- [ ] Integration with design systems
- [ ] Collaborative review features
