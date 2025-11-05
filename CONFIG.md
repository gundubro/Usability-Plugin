# Environment Configuration Guide

## Required Environment Variables

Create a `.env` file in the project root with the following variables:

### LLM Provider Selection
```env
VITE_LLM_PROVIDER=openai
```
Options: `openai`, `anthropic`, `local`

### API Configuration
```env
VITE_API_BASE=https://api.openai.com/v1
```

### API Keys
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

## Provider-Specific Configuration

### OpenAI
```env
VITE_LLM_PROVIDER=openai
VITE_API_BASE=https://api.openai.com/v1
VITE_OPENAI_API_KEY=sk-...
```

### Anthropic
```env
VITE_LLM_PROVIDER=anthropic
VITE_API_BASE=https://api.anthropic.com/v1
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### Local LLM (e.g., Ollama)
```env
VITE_LLM_PROVIDER=local
VITE_API_BASE=http://localhost:11434
```

## Security Notes

- Never commit API keys to version control
- Use environment variables for all sensitive data
- Consider using a proxy server for production deployments
- Rotate API keys regularly

## Troubleshooting

### Common Issues

1. **Build fails**: Check that all environment variables are set
2. **API errors**: Verify API keys and base URLs
3. **Plugin won't load**: Ensure manifest.json is valid
4. **Analysis fails**: Check network connectivity and API limits

### Mock Mode

If no API keys are configured, the plugin will run in mock mode with sample data for testing the UI and functionality.
