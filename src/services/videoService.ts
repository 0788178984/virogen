import axios from 'axios';

// API Configurations
const CREATOMATE_API_URL = 'https://api.creatomate.com/v1';
const CREATOMATE_API_KEY = process.env.REACT_APP_CREATOMATE_API_KEY || 'your-creatomate-key';

const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1';
const ELEVENLABS_API_KEY = process.env.REACT_APP_ELEVENLABS_API_KEY || 'your-elevenlabs-key';

const PIXABAY_API_URL = 'https://pixabay.com/api/';
const PIXABAY_API_KEY = process.env.REACT_APP_PIXABAY_API_KEY || 'your-pixabay-key';

function isCreatomatePlaceholder(key: string): boolean {
  const k = (key || '').trim().toLowerCase();
  if (!k) return true;
  if (k.startsWith('your-')) return true;
  if (k.includes('replace') || k.includes('demo')) return true;
  return false;
}

export interface VideoGenerationRequest {
  script: string;
  images: File[];
  audioFile?: File;
  voiceSettings: {
    useAI: boolean;
    voiceType: string;
    speed: number;
  };
  videoStyle: string;
  captionStyle: {
    style: string;
    fontSize: string;
    position: string;
    animation: string;
  };
  duration: number;
  advanced: {
    aspectRatio: string;
    quality: string;
    watermark: boolean;
    colorFilter: string;
    speed: number;
  };
}

export interface VideoEnhancementRequest {
  videoFile: File;
  filter: string;
  brightness: number;
  contrast: number;
  saturation: number;
  speed: number;
  audioEnhancement: string;
  quality: string;
  watermark: boolean;
  stabilization: boolean;
  colorGrading: string;
  soundEffect: string;
}

export interface VideoEnhancementResponse {
  success: boolean;
  enhancedVideoUrl?: string;
  error?: string;
  processingId?: string;
}

export interface VideoGenerationResponse {
  success: boolean;
  videoUrl?: string;
  error?: string;
  generationId?: string;
}

class VideoService {
  // ElevenLabs Voice Generation
  async generateVoice(text: string, voiceId: string, speed: number = 1.0): Promise<string> {
    try {
      const response = await axios.post(
        `${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`,
        {
          text: text,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.75,
            similarity_boost: 0.75,
            speed: speed
          }
        },
        {
          headers: {
            'Accept': 'audio/mpeg',
            'xi-api-key': ELEVENLABS_API_KEY,
            'Content-Type': 'application/json'
          },
          responseType: 'blob'
        }
      );

      return URL.createObjectURL(response.data);
    } catch (error: any) {
      console.error('ElevenLabs Error:', error);
      throw new Error('Failed to generate voice');
    }
  }

  // Get available voices
  async getVoices(): Promise<any[]> {
    try {
      const response = await axios.get(
        `${ELEVENLABS_API_URL}/voices`,
        {
          headers: {
            'xi-api-key': ELEVENLABS_API_KEY
          }
        }
      );

      return response.data.voices.filter((voice: any) => 
        voice.category === 'premade' && voice.language === 'en'
      );
    } catch (error: any) {
      console.error('Error fetching voices:', error);
      return [];
    }
  }

  // Pixabay Image Search
  async searchImages(query: string, perPage: number = 20): Promise<any[]> {
    try {
      const response = await axios.get(PIXABAY_API_URL, {
        params: {
          key: PIXABAY_API_KEY,
          q: query,
          image_type: 'photo',
          orientation: 'vertical',
          category: 'people',
          min_width: 720,
          min_height: 1280,
          per_page: perPage,
          safesearch: true
        }
      });

      return response.data.hits;
    } catch (error: any) {
      console.error('Pixabay Error:', error);
      return [];
    }
  }

  // Pixabay Music Search
  async searchMusic(genre: string = 'trending'): Promise<any[]> {
    try {
      // Only make API call if we have a valid API key
      if (PIXABAY_API_KEY === 'your-pixabay-key-here') {
        // Return mock data for demo purposes
        return this.getMockMusicData(genre);
      }

      const response = await axios.get(PIXABAY_API_URL, {
        params: {
          key: PIXABAY_API_KEY,
          q: genre,
          media_type: 'music',
          category: 'music',
          per_page: 20
        }
      });

      return response.data.hits;
    } catch (error: any) {
      console.error('Pixabay Music Error:', error);
      // Return mock data as fallback
      return this.getMockMusicData(genre);
    }
  }

  // Mock music data for demo purposes
  private getMockMusicData(genre: string): any[] {
    const mockTracks = [
      { id: 1, tags: `${genre} beat`, url: '#', duration: 120 },
      { id: 2, tags: `upbeat ${genre}`, url: '#', duration: 90 },
      { id: 3, tags: `${genre} mix`, url: '#', duration: 150 },
      { id: 4, tags: `trending ${genre}`, url: '#', duration: 110 },
      { id: 5, tags: `${genre} vibe`, url: '#', duration: 100 }
    ];
    return mockTracks;
  }

  // Creatomate Video Generation
  async generateVideo(request: VideoGenerationRequest): Promise<VideoGenerationResponse> {
    try {
      // Create source objects for images
      const imageSources = request.images.map((image, index) => ({
        type: 'image',
        source_url: URL.createObjectURL(image),
        duration: request.duration / request.images.length
      }));

      // Create video template based on style
      const template = this.getVideoTemplate(request.videoStyle, request.captionStyle);

      // Prepare the video generation request
      const videoRequest = {
        template_id: template.templateId,
        modifications: {
          ...template.modifications,
          script: request.script,
          duration: request.duration,
          aspect_ratio: request.advanced.aspectRatio,
          quality: request.advanced.quality,
          watermark: request.advanced.watermark,
          color_filter: request.advanced.colorFilter,
          speed: request.advanced.speed,
          sources: imageSources
        }
      };

      // Call Creatomate API
      const response = await axios.post(
        `${CREATOMATE_API_URL}/renders`,
        videoRequest,
        {
          headers: {
            'Authorization': `Bearer ${CREATOMATE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        videoUrl: response.data.url,
        generationId: response.data.id
      };

    } catch (error: any) {
      console.error('Creatomate Error:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to generate video'
      };
    }
  }

  // Get video generation status
  async getGenerationStatus(generationId: string): Promise<any> {
    try {
      const response = await axios.get(
        `${CREATOMATE_API_URL}/renders/${generationId}`,
        {
          headers: {
            'Authorization': `Bearer ${CREATOMATE_API_KEY}`
          }
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Status check error:', error);
      return null;
    }
  }

  // Video Enhancement Method
  async enhanceVideo(request: VideoEnhancementRequest): Promise<VideoEnhancementResponse> {
    try {
      // Check if we have valid API credentials
      if (isCreatomatePlaceholder(CREATOMATE_API_KEY)) {
        // Return demo response for development
        return {
          success: true,
          enhancedVideoUrl: URL.createObjectURL(request.videoFile),
          processingId: 'demo-' + Date.now()
        };
      }

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('video', request.videoFile);
      formData.append('filter', request.filter);
      formData.append('brightness', request.brightness.toString());
      formData.append('contrast', request.contrast.toString());
      formData.append('saturation', request.saturation.toString());
      formData.append('speed', request.speed.toString());
      formData.append('audioEnhancement', request.audioEnhancement);
      formData.append('quality', request.quality);
      formData.append('watermark', request.watermark.toString());
      formData.append('stabilization', request.stabilization.toString());
      formData.append('colorGrading', request.colorGrading);
      formData.append('soundEffect', request.soundEffect);

      // Call video enhancement API (this would be your backend service)
      const response = await axios.post(
        `${CREATOMATE_API_URL}/enhance`,
        formData,
        {
          headers: {
            'Authorization': `Bearer ${CREATOMATE_API_KEY}`,
            'Content-Type': 'multipart/form-data'
          },
          timeout: 300000 // 5 minutes timeout for video processing
        }
      );

      return {
        success: true,
        enhancedVideoUrl: response.data.enhancedUrl,
        processingId: response.data.id
      };

    } catch (error: any) {
      console.error('Video Enhancement Error:', error);
      
      // Fallback to demo mode
      if (error.response?.status === 404 || isCreatomatePlaceholder(CREATOMATE_API_KEY)) {
        return {
          success: true,
          enhancedVideoUrl: URL.createObjectURL(request.videoFile),
          processingId: 'demo-' + Date.now()
        };
      }
      
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to enhance video'
      };
    }
  }

  // Get enhancement status
  async getEnhancementStatus(processingId: string): Promise<any> {
    try {
      const response = await axios.get(
        `${CREATOMATE_API_URL}/enhance/${processingId}`,
        {
          headers: {
            'Authorization': `Bearer ${CREATOMATE_API_KEY}`
          }
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Enhancement status check error:', error);
      return null;
    }
  }

  // Get video template based on style
  private getVideoTemplate(style: string, captionStyle: any) {
    const templates: { [key: string]: any } = {
      'Viral Trending': {
        templateId: 'viral-trending-template',
        modifications: {
          transition_style: 'fast-cuts',
          text_style: 'bold',
          text_color: '#FFFFFF',
          text_animation: 'pop',
          effects: ['glitch', 'zoom', 'shake'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'Cinematic': {
        templateId: 'cinematic-template',
        modifications: {
          transition_style: 'smooth-dissolve',
          text_style: 'elegant',
          text_color: '#F0F0F0',
          text_animation: 'fade',
          effects: ['film-grain', 'vignette'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'Classic TikTok': {
        templateId: 'classic-tiktok-template',
        modifications: {
          transition_style: 'tiktok-default',
          text_style: 'tiktok-font',
          text_color: '#FFFFFF',
          text_animation: 'bounce',
          effects: ['tiktok-effects'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'Aesthetic': {
        templateId: 'aesthetic-template',
        modifications: {
          transition_style: 'soft-fade',
          text_style: 'soft',
          text_color: '#FFE4E1',
          text_animation: 'slide',
          effects: ['soft-glow', 'pastel'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'High Energy': {
        templateId: 'high-energy-template',
        modifications: {
          transition_style: 'rapid-cuts',
          text_style: 'bold-italic',
          text_color: '#FFFF00',
          text_animation: 'bounce',
          effects: ['flash', 'strobe', 'energy-bars'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'Comedy': {
        templateId: 'comedy-template',
        modifications: {
          transition_style: 'funny-jumps',
          text_style: 'comic-sans',
          text_color: '#FF69B4',
          text_animation: 'wobble',
          effects: ['meme-effects', 'funny-filters'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'News Style': {
        templateId: 'news-template',
        modifications: {
          transition_style: 'professional',
          text_style: 'news-font',
          text_color: '#FFFFFF',
          text_animation: 'typewriter',
          effects: ['news-ticker', 'lower-thirds'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      },
      'Smooth & Chill': {
        templateId: 'chill-template',
        modifications: {
          transition_style: 'gentle-fade',
          text_style: 'rounded',
          text_color: '#E6E6FA',
          text_animation: 'float',
          effects: ['soft-blur', 'dreamy'],
          caption_style: captionStyle.style,
          caption_size: captionStyle.fontSize,
          caption_position: captionStyle.position,
          caption_animation: captionStyle.animation
        }
      }
    };

    return templates[style] || templates['Classic TikTok'];
  }

  // Upload video to cloud storage (placeholder)
  async uploadVideo(videoBlob: Blob, fileName: string): Promise<string> {
    // This would integrate with your cloud storage solution
    // For now, return a placeholder URL
    return `https://storage.viralgen.ai/videos/${fileName}`;
  }

  // Get trending music categories
  getMusicCategories() {
    return [
      { id: 'trending', name: '🔥 Trending Now', emoji: '🔥' },
      { id: 'happy', name: '😊 Happy & Upbeat', emoji: '😊' },
      { id: 'emotional', name: '😢 Emotional & Sad', emoji: '😢' },
      { id: 'motivational', name: '💪 Motivational', emoji: '💪' },
      { id: 'afrobeats', name: '🎵 Afrobeats', emoji: '🎵' },
      { id: 'hiphop', name: '🎶 Hip Hop', emoji: '🎶' },
      { id: 'cinematic', name: '🎸 Cinematic', emoji: '🎸' },
      { id: 'chill', name: '🌙 Chill & Lofi', emoji: '🌙' },
      { id: 'energy', name: '⚡ High Energy', emoji: '⚡' },
      { id: 'romantic', name: '❤️ Romantic', emoji: '❤️' }
    ];
  }

  // Get voice options
  getVoiceOptions() {
    return [
      { id: 'male-deep-african', name: 'Male - Deep African', gender: 'male', accent: 'african' },
      { id: 'male-professional', name: 'Male - Professional', gender: 'male', accent: 'neutral' },
      { id: 'female-energetic', name: 'Female - Energetic', gender: 'female', accent: 'neutral' },
      { id: 'female-calm', name: 'Female - Calm', gender: 'female', accent: 'neutral' },
      { id: 'male-young-trendy', name: 'Male - Young & Trendy', gender: 'male', accent: 'modern' },
      { id: 'female-storyteller', name: 'Female - Storyteller', gender: 'female', accent: 'warm' }
    ];
  }
}

export const videoService = new VideoService();
