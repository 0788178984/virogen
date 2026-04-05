import axios from 'axios';

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_API_KEY = process.env.REACT_APP_CLAUDE_API_KEY || '';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const OPENROUTER_KEY = process.env.REACT_APP_OPENROUTER_API_KEY || '';
const OPENROUTER_MODEL =
  process.env.REACT_APP_OPENROUTER_MODEL || 'anthropic/claude-3.5-sonnet';

function isPlaceholderAiKey(key: string): boolean {
  const k = (key || '').trim().toLowerCase();
  return !k || k.startsWith('your-');
}

export interface ScriptGenerationRequest {
  topic: string;
  category: string;
  duration: number;
}

export interface HashtagGenerationRequest {
  topic: string;
  category: string;
}

export interface ViralScoreRequest {
  script: string;
  category: string;
  style: string;
  duration: number;
}

export interface AIResponse {
  success: boolean;
  data?: any;
  error?: string;
}

class AIService {
  private async callOpenRouter(systemPrompt: string, userPrompt: string): Promise<AIResponse> {
    try {
      const response = await axios.post(
        OPENROUTER_URL,
        {
          model: OPENROUTER_MODEL,
          max_tokens: 1000,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${OPENROUTER_KEY}`,
            'HTTP-Referer': window.location.origin,
            'X-Title': 'VIRALGEN AI',
          },
        }
      );

      const text = response.data?.choices?.[0]?.message?.content;
      if (!text || typeof text !== 'string') {
        return { success: false, error: 'Empty response from OpenRouter' };
      }

      return { success: true, data: text };
    } catch (error: any) {
      console.error('OpenRouter API Error:', error);
      const msg =
        error.response?.data?.error?.message ||
        error.response?.data?.message ||
        error.message ||
        'Failed to generate AI content';
      return { success: false, error: msg };
    }
  }

  private async callClaudeAPI(systemPrompt: string, userPrompt: string): Promise<AIResponse> {
    try {
      const response = await axios.post(
        CLAUDE_API_URL,
        {
          model: 'claude-3-sonnet-20240229',
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': CLAUDE_API_KEY,
            'anthropic-version': '2023-06-01',
          },
        }
      );

      return {
        success: true,
        data: response.data.content[0].text,
      };
    } catch (error: any) {
      console.error('Claude API Error:', error);
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to generate AI content',
      };
    }
  }

  /** Prefer OpenRouter when configured; otherwise direct Anthropic. */
  private async callLLM(systemPrompt: string, userPrompt: string): Promise<AIResponse> {
    if (!isPlaceholderAiKey(OPENROUTER_KEY)) {
      return this.callOpenRouter(systemPrompt, userPrompt);
    }
    if (!isPlaceholderAiKey(CLAUDE_API_KEY)) {
      return this.callClaudeAPI(systemPrompt, userPrompt);
    }
    return {
      success: false,
      error:
        'No AI key configured. Add REACT_APP_OPENROUTER_API_KEY or REACT_APP_CLAUDE_API_KEY to your .env file.',
    };
  }

  async generateViralScript(request: ScriptGenerationRequest): Promise<AIResponse> {
    const systemPrompt = `You are a world class viral TikTok content creator who knows exactly what makes videos go viral. 
Generate a short punchy viral TikTok script based on the user's topic. Include:
- A strong hook in first 3 seconds
- Fast paced engaging content
- Strong call to action at end
- Trending phrases and language
- Emojis throughout
- Maximum engagement techniques
Keep it under 150 words. Make it irresistible.`;

    const userPrompt = `Generate a viral TikTok script about "${request.topic}" in the ${request.category} category. 
The video should be approximately ${request.duration} seconds long.
Make it engaging, trending, and optimized for TikTok's algorithm.`;

    return this.callLLM(systemPrompt, userPrompt);
  }

  async generateHashtags(request: HashtagGenerationRequest): Promise<AIResponse> {
    const systemPrompt = `You are a TikTok hashtag expert who knows which hashtags perform best.
Generate viral TikTok hashtags that maximize reach and engagement.`;

    const userPrompt = `Generate 30 viral TikTok hashtags for a video about "${request.topic}" in the ${request.category} niche. 
Mix of:
- 10 high volume hashtags (1B+ views)
- 10 medium hashtags (100M views)  
- 10 niche specific hashtags
Format as: #hashtag1 #hashtag2 #hashtag3 etc (all on one line)`;

    return this.callLLM(systemPrompt, userPrompt);
  }

  async calculateViralScore(request: ViralScoreRequest): Promise<AIResponse> {
    const systemPrompt = `You are a TikTok analytics expert who can predict video virality.
Analyze content and give a viral score from 0-100 with detailed explanation.`;

    const userPrompt = `Analyze this TikTok video content and predict its viral potential:

Script: "${request.script}"
Category: ${request.category}
Style: ${request.style}
Duration: ${request.duration} seconds

Provide:
1. A viral score from 0-100
2. Brief explanation of the score
3. Key strengths and weaknesses
4. Suggestions to improve virality

Format your response as JSON:
{
  "score": 85,
  "explanation": "Brief explanation here",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "suggestions": ["suggestion1", "suggestion2"]
}`;

    return this.callLLM(systemPrompt, userPrompt);
  }

  async generateVideoTitle(script: string, category: string): Promise<AIResponse> {
    const systemPrompt = `You are a TikTok title expert who creates catchy, viral-worthy titles.`;

    const userPrompt = `Generate 5 viral TikTok titles for this script in the ${category} category:

Script: "${script}"

Make titles:
- Under 50 characters each
- Click-worthy and curiosity-driven
- Include relevant emojis
- Optimize for TikTok algorithm

Format as a numbered list:
1. Title 1
2. Title 2
3. Title 3
4. Title 4
5. Title 5`;

    return this.callLLM(systemPrompt, userPrompt);
  }
}

export const aiService = new AIService();
