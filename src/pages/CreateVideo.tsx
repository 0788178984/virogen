import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  PlayIcon,
  PauseIcon,
  SparklesIcon,
  PhotoIcon,
  MusicalNoteIcon,
  MicrophoneIcon,
  XMarkIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  DocumentTextIcon,
  SpeakerWaveIcon,
  ClockIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
import { aiService } from '../services/aiService';
import { videoService } from '../services/videoService';

interface VideoData {
  category: string;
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
    intro: boolean;
    outro: boolean;
    colorFilter: string;
    speed: number;
  };
}

const cartoonStyles = [
  { id: 'anime', name: 'Anime', emoji: '🌸' },
  { id: 'cartoon', name: 'Cartoon', emoji: '🎨' },
  { id: 'comic', name: 'Comic Book', emoji: '💥' },
  { id: 'chibi', name: 'Chibi', emoji: '🥰' },
  { id: 'pixel', name: 'Pixel Art', emoji: '🎮' },
  { id: 'disney', name: 'Disney Style', emoji: '🏰' },
  { id: 'simpsons', name: 'Simpsons', emoji: '🟡' },
  { id: '3d', name: '3D Cartoon', emoji: '🎭' },
];

const stockImageThemes = [
  { id: 'nature', name: 'Nature', emoji: '🌿' },
  { id: 'technology', name: 'Technology', emoji: '💻' },
  { id: 'business', name: 'Business', emoji: '📊' },
  { id: 'lifestyle', name: 'Lifestyle', emoji: '🌟' },
  { id: 'food', name: 'Food', emoji: '🍔' },
  { id: 'travel', name: 'Travel', emoji: '✈️' },
  { id: 'fitness', name: 'Fitness', emoji: '🏃' },
  { id: 'fashion', name: 'Fashion', emoji: '👗' },
  { id: 'abstract', name: 'Abstract', emoji: '🎨' },
];

const CreateVideo: React.FC = () => {
  const categories = [
    { id: 'entertainment', name: 'Entertainment', emoji: '🎭', description: 'Funny skits, challenges, reactions' },
    { id: 'education', name: 'Education', emoji: '📚', description: 'Tips, tutorials, how-to guides' },
    { id: 'business', name: 'Business', emoji: '💼', description: 'Product showcase, brand promotion' },
    { id: 'music', name: 'Music & Dance', emoji: '🎵', description: 'Music videos, dance trends' },
    { id: 'food', name: 'Food & Cooking', emoji: '🍕', description: 'Recipe videos, food reviews' },
    { id: 'fitness', name: 'Fitness & Health', emoji: '💪', description: 'Workout tips, health advice' },
    { id: 'travel', name: 'Travel & Lifestyle', emoji: '✈️', description: 'Travel vlogs, lifestyle content' },
    { id: 'finance', name: 'Finance & Money', emoji: '💰', description: 'Money tips, business advice' },
    { id: 'gaming', name: 'Gaming', emoji: '🎮', description: 'Gaming highlights, tips' },
    { id: 'news', name: 'News & Current Events', emoji: '🌍', description: 'Breaking news, trending topics' },
    { id: 'beauty', name: 'Beauty & Fashion', emoji: '💄', description: 'Makeup tutorials, fashion tips' },
    { id: 'home', name: 'Home & DIY', emoji: '🏠', description: 'Home decor, DIY projects' }
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationStatus, setGenerationStatus] = useState('');
  const [aiScript, setAiScript] = useState('');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [audioPreview, setAudioPreview] = useState<string | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [selectedMusic, setSelectedMusic] = useState<any>(null);
  const [musicLibrary, setMusicLibrary] = useState<any[]>([]);
  const [imageMode, setImageMode] = useState<'upload' | 'cartoon' | 'stock'>('cartoon');
  const [selectedCartoonStyle, setSelectedCartoonStyle] = useState<any>(null);
  const [selectedStockTheme, setSelectedStockTheme] = useState<any>(null);
  const [generatedHashtags, setGeneratedHashtags] = useState('');
  const [isGeneratingHashtags, setIsGeneratingHashtags] = useState(false);
  const [viralScore, setViralScore] = useState<any>(null);
  const [isCalculatingScore, setIsCalculatingScore] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Set default values after component mounts
  useEffect(() => {
    setSelectedCartoonStyle(cartoonStyles[0]);
    setSelectedStockTheme(stockImageThemes[0]);
  }, []);

  const [videoData, setVideoData] = useState<VideoData>({
    category: '',
    script: '',
    images: [],
    voiceSettings: {
      useAI: true,
      voiceType: 'female-energetic',
      speed: 1.0
    },
    videoStyle: 'Viral Trending',
    captionStyle: {
      style: 'Bold White',
      fontSize: 'Medium',
      position: 'Bottom',
      animation: 'Pop'
    },
    duration: 30,
    advanced: {
      aspectRatio: '9:16',
      quality: 'HD 1080p',
      watermark: true,
      intro: false,
      outro: false,
      colorFilter: 'None',
      speed: 1.0
    }
  });

  const videoStyles = [
    { id: 'viral-trending', name: 'Viral Trending', emoji: '🔥', description: 'Fast cuts, bold text, trending effects' },
    { id: 'cinematic', name: 'Cinematic', emoji: '🎬', description: 'Smooth transitions, dramatic effects' },
    { id: 'classic-tiktok', name: 'Classic TikTok', emoji: '📱', description: 'Standard TikTok format and effects' },
    { id: 'aesthetic', name: 'Aesthetic', emoji: '💫', description: 'Soft colors, smooth animations' },
    { id: 'high-energy', name: 'High Energy', emoji: '⚡', description: 'Fast paced, intense effects' },
    { id: 'comedy', name: 'Comedy', emoji: '😂', description: 'Funny effects, meme style' },
    { id: 'news-style', name: 'News Style', emoji: '📰', description: 'Professional news format' },
    { id: 'smooth-chill', name: 'Smooth & Chill', emoji: '🌊', description: 'Relaxed pace, soft transitions' }
  ];

  const captionStyles = [
    'Bold White', 'Neon Yellow', 'Gradient Pink Purple', 'Classic Subtitle', 'No Captions'
  ];

  const fontSizes = ['Small', 'Medium', 'Large'];
  const positions = ['Top', 'Middle', 'Bottom'];
  const animations = ['Pop', 'Fade', 'Slide', 'Bounce'];

  const steps = [
    { number: 1, title: 'Choose Category' },
    { number: 2, title: 'Input Content' },
    { number: 3, title: 'Video Style' },
    { number: 4, title: 'Caption Style' },
    { number: 5, title: 'Video Length' },
    { number: 6, title: 'Advanced Options' }
  ];

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 10,
    onDrop: (acceptedFiles) => {
      setVideoData(prev => ({
        ...prev,
        images: [...prev.images, ...acceptedFiles]
      }));
    }
  });

  const { getRootProps: getAudioRootProps, getInputProps: getAudioInputProps } = useDropzone({
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a', '.aac']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setVideoData(prev => ({
          ...prev,
          audioFile: file
        }));
        const url = URL.createObjectURL(file);
        setAudioPreview(url);
        setSelectedMusic(null);
      }
    }
  });

  useEffect(() => {
    if (currentStep === 2) {
      loadMusicLibrary();
    }
  }, [currentStep]);

  const loadMusicLibrary = async () => {
    try {
      const categories = videoService.getMusicCategories();
      const allMusic = [];
      for (const category of categories) {
        const music = await videoService.searchMusic(category.id);
        allMusic.push(...music.map(track => ({ ...track, category: category.name })));
      }
      setMusicLibrary(allMusic.slice(0, 20));
    } catch (error) {
      console.error('Error loading music library:', error);
    }
  };

  const generateAIScript = async () => {
    if (!videoData.script.trim()) {
      alert('Please enter a topic for your video first');
      return;
    }

    setIsGeneratingScript(true);
    try {
      const response = await aiService.generateViralScript({
        topic: videoData.script,
        category: videoData.category,
        duration: videoData.duration
      });

      if (response.success && response.data) {
        setAiScript(response.data);
        setVideoData(prev => ({ ...prev, script: response.data }));
      } else {
        alert('Failed to generate script: ' + response.error);
      }
    } catch (error) {
      console.error('Error generating script:', error);
      alert('Failed to generate script. Please try again.');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const generateHashtags = async () => {
    if (!videoData.script.trim()) {
      alert('Please enter a topic for your video first');
      return;
    }

    setIsGeneratingHashtags(true);
    try {
      const response = await aiService.generateHashtags({
        topic: videoData.script,
        category: videoData.category
      });

      if (response.success && response.data) {
        setGeneratedHashtags(response.data);
      } else {
        alert('Failed to generate hashtags: ' + response.error);
      }
    } catch (error) {
      console.error('Error generating hashtags:', error);
      alert('Failed to generate hashtags. Please try again.');
    } finally {
      setIsGeneratingHashtags(false);
    }
  };

  const calculateViralScore = async () => {
    if (!videoData.script.trim()) {
      alert('Please enter a topic for your video first');
      return;
    }

    setIsCalculatingScore(true);
    try {
      const response = await aiService.calculateViralScore({
        script: videoData.script,
        category: videoData.category,
        style: videoData.videoStyle,
        duration: videoData.duration
      });

      if (response.success && response.data) {
        try {
          const scoreData = JSON.parse(response.data);
          setViralScore(scoreData);
        } catch (parseError) {
          // Fallback if JSON parsing fails
          setViralScore({
            score: 75,
            explanation: response.data,
            strengths: ['Good content', 'Engaging topic'],
            weaknesses: ['Could be shorter', 'Add more trends'],
            suggestions: ['Add trending music', 'Include call to action']
          });
        }
      } else {
        alert('Failed to calculate viral score: ' + response.error);
      }
    } catch (error) {
      console.error('Error calculating viral score:', error);
      alert('Failed to calculate viral score. Please try again.');
    } finally {
      setIsCalculatingScore(false);
    }
  };

  const removeImage = (index: number) => {
    setVideoData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const selectMusic = (music: any) => {
    setSelectedMusic(music);
    setAudioPreview(music.url);
    setVideoData(prev => ({
      ...prev,
      audioFile: undefined
    }));
  };

  const generateVideo = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    const statusMessages = [
      'Analyzing your content...',
      'Generating viral script...',
      'Creating visuals...',
      imageMode === 'cartoon' ? 'Drawing cartoon characters...' : 
      imageMode === 'stock' ? 'Selecting stock images...' : 
      'Processing uploaded images...',
      'Adding background music...',
      'Generating AI voice...',
      'Applying effects and transitions...',
      'Adding captions...',
      'Finalizing your viral video...',
      'Almost ready...',
      '🎉 Your video is ready!'
    ];

    try {
      // Step 1: Generate AI script if not already generated
      setGenerationStatus(statusMessages[1]);
      setGenerationProgress(10);
      
      let finalScript = videoData.script;
      if (!aiScript && videoData.script.length < 100) {
        const scriptResponse = await aiService.generateViralScript({
          topic: videoData.script,
          category: videoData.category,
          duration: videoData.duration
        });
        if (scriptResponse.success) {
          finalScript = scriptResponse.data;
          setAiScript(finalScript);
        }
      }

      // Step 2: Handle images based on mode
      setGenerationStatus(statusMessages[3]);
      setGenerationProgress(30);
      
      let finalImages = [...videoData.images];
      
      if (imageMode === 'stock' && finalImages.length === 0) {
        // Get stock images based on category
        const stockImages = await videoService.searchImages(videoData.category, 5);
        // Convert to File objects (in real implementation, you'd download and convert)
        console.log('Found stock images:', stockImages.length);
      } else if (imageMode === 'cartoon' && finalImages.length === 0) {
        // In real implementation, generate cartoon images
        console.log('Generating cartoon images with style:', selectedCartoonStyle?.name);
      }

      // Step 3: Generate AI voice if needed
      setGenerationStatus(statusMessages[6]);
      setGenerationProgress(60);
      
      let audioFile = videoData.audioFile;
      if (videoData.voiceSettings.useAI && !audioFile) {
        try {
          const voiceUrl = await videoService.generateVoice(
            finalScript,
            videoData.voiceSettings.voiceType,
            videoData.voiceSettings.speed
          );
          // Convert URL to File (in real implementation)
          console.log('Generated AI voice:', voiceUrl);
        } catch (voiceError) {
          console.error('Voice generation failed:', voiceError);
        }
      }

      // Step 4: Generate video with Creatomate
      setGenerationStatus(statusMessages[9]);
      setGenerationProgress(80);
      
      const videoResponse = await videoService.generateVideo({
        script: finalScript,
        images: finalImages,
        audioFile: audioFile,
        voiceSettings: videoData.voiceSettings,
        videoStyle: videoData.videoStyle,
        captionStyle: videoData.captionStyle,
        duration: videoData.duration,
        advanced: videoData.advanced
      });

      if (videoResponse.success && videoResponse.videoUrl) {
        setGenerationStatus(statusMessages[11]);
        setGenerationProgress(100);
        
        // Navigate to result page after a short delay
        setTimeout(() => {
          setGenerationStatus('Video generated successfully! Redirecting...');
          // In real implementation, navigate with video data
          // window.location.href = `/result?video=${videoResponse.videoUrl}&id=${videoResponse.generationId}`;
        }, 2000);
      } else {
        throw new Error(videoResponse.error || 'Video generation failed');
      }
      
    } catch (error: any) {
      console.error('Error generating video:', error);
      setGenerationStatus(`Error: ${error.message}`);
      alert(`Failed to generate video: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
        <span className="gradient-text">Choose Your Content Type</span>
      </h1>
      <p className="text-xl text-gray-300 mb-8">Select the category that best fits your video</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setSelectedCategory(category.id);
              setVideoData(prev => ({ ...prev, category: category.id }));
              setCurrentStep(2);
            }}
            className={`glass-morphism p-6 rounded-2xl cursor-pointer card-hover border-2 ${
              selectedCategory === category.id ? 'border-electric-purple' : 'border-transparent'
            }`}
          >
            <div className="text-4xl mb-3">{category.emoji}</div>
            <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
            <p className="text-sm text-gray-400">{category.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold gradient-text text-center mb-8">Input Your Content</h2>

      {/* Section A - Text Input */}
      <div className="glass-morphism p-8 rounded-2xl">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <DocumentTextIcon className="h-6 w-6 text-electric-purple mr-2" />
          What is your video about?
        </h3>
        <textarea
          value={videoData.script}
          onChange={(e) => setVideoData(prev => ({ ...prev, script: e.target.value }))}
          placeholder="Example: 5 tips to make money online in Uganda"
          className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-electric-purple resize-none"
          maxLength={500}
        />
        <div className="flex justify-between items-center mt-3">
          <span className="text-sm text-gray-400">{videoData.script.length}/500 characters</span>
          <button
            onClick={generateAIScript}
            disabled={isGeneratingScript || !videoData.script.trim()}
            className="btn-secondary px-4 py-2 flex items-center disabled:opacity-50"
          >
            <SparklesIcon className="h-4 w-4 mr-2" />
            {isGeneratingScript ? 'Generating...' : 'Generate Viral Script with AI'}
          </button>
        </div>
        {aiScript && (
          <div className="mt-4 p-4 bg-electric-purple/10 rounded-lg border border-electric-purple/30">
            <p className="text-sm text-gray-300">{aiScript}</p>
          </div>
        )}

        {/* Hashtag Generation */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-white font-medium flex items-center">
              <SparklesIcon className="h-5 w-5 text-neon-pink mr-2" />
              Generate Viral Hashtags
            </p>
            <button
              onClick={generateHashtags}
              disabled={isGeneratingHashtags}
              className="px-4 py-2 bg-neon-pink hover:bg-neon-pink/80 disabled:opacity-50 text-white rounded-full text-sm font-medium transition-all"
            >
              {isGeneratingHashtags ? 'Generating...' : 'Generate Hashtags'}
            </button>
          </div>
          {generatedHashtags && (
            <div className="mt-3 p-4 bg-neon-pink/10 rounded-lg border border-neon-pink/30">
              <p className="text-sm text-gray-300 mb-2">AI-Generated Hashtags:</p>
              <p className="text-sm text-white font-mono break-all">{generatedHashtags}</p>
              <button
                onClick={() => navigator.clipboard.writeText(generatedHashtags)}
                className="mt-3 px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-xs transition-all"
              >
                📋 Copy Hashtags
              </button>
            </div>
          )}
        </div>

        {/* Viral Score Calculator */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-white font-medium flex items-center">
              <RocketLaunchIcon className="h-5 w-5 text-bright-cyan mr-2" />
              Calculate Viral Score
            </p>
            <button
              onClick={calculateViralScore}
              disabled={isCalculatingScore}
              className="px-4 py-2 bg-bright-cyan hover:bg-bright-cyan/80 disabled:opacity-50 text-white rounded-full text-sm font-medium transition-all"
            >
              {isCalculatingScore ? 'Calculating...' : 'Calculate Score'}
            </button>
          </div>
          {viralScore && (
            <div className="mt-3 p-4 bg-bright-cyan/10 rounded-lg border border-bright-cyan/30">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-medium">Viral Potential Score</h4>
                <div className={`text-2xl font-bold ${
                  viralScore.score >= 80 ? 'text-green-400' : 
                  viralScore.score >= 60 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {viralScore.score}/100
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-3">{viralScore.explanation}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-green-400 font-medium mb-1">✅ Strengths</p>
                  <ul className="text-xs text-gray-300 space-y-1">
                    {viralScore.strengths?.map((strength: string, index: number) => (
                      <li key={index}>• {strength}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-red-400 font-medium mb-1">⚠️ Weaknesses</p>
                  <ul className="text-xs text-gray-300 space-y-1">
                    {viralScore.weaknesses?.map((weakness: string, index: number) => (
                      <li key={index}>• {weakness}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {viralScore.suggestions && (
                <div className="mt-3">
                  <p className="text-xs text-bright-cyan font-medium mb-1">💡 Suggestions</p>
                  <ul className="text-xs text-gray-300 space-y-1">
                    {viralScore.suggestions.map((suggestion: string, index: number) => (
                      <li key={index}>• {suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Section B - Upload Images (Optional) */}
      <div className="glass-morphism p-8 rounded-2xl">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <PhotoIcon className="h-6 w-6 text-electric-purple mr-2" />
          Add Images (Optional)
        </h3>
        
        <div className="mb-6">
          <p className="text-gray-300 mb-4">Choose how you want to add visuals to your video:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <button
              onClick={() => setImageMode('upload')}
              className={`p-4 rounded-lg border-2 transition-all ${
                imageMode === 'upload' 
                  ? 'border-electric-purple bg-electric-purple/20' 
                  : 'border-gray-600 hover:border-electric-purple'
              }`}
            >
              <PhotoIcon className="h-8 w-8 text-electric-purple mx-auto mb-2" />
              <p className="text-white font-medium">Upload My Images</p>
              <p className="text-gray-400 text-sm">Use your own photos</p>
            </button>
            
            <button
              onClick={() => setImageMode('cartoon')}
              className={`p-4 rounded-lg border-2 transition-all ${
                imageMode === 'cartoon' 
                  ? 'border-electric-purple bg-electric-purple/20' 
                  : 'border-gray-600 hover:border-electric-purple'
              }`}
            >
              <SparklesIcon className="h-8 w-8 text-neon-pink mx-auto mb-2" />
              <p className="text-white font-medium">AI Cartoons</p>
              <p className="text-gray-400 text-sm">Generate cartoon images</p>
            </button>
            
            <button
              onClick={() => setImageMode('stock')}
              className={`p-4 rounded-lg border-2 transition-all ${
                imageMode === 'stock' 
                  ? 'border-electric-purple bg-electric-purple/20' 
                  : 'border-gray-600 hover:border-electric-purple'
              }`}
            >
              <RocketLaunchIcon className="h-8 w-8 text-bright-cyan mx-auto mb-2" />
              <p className="text-white font-medium">Stock Images</p>
              <p className="text-gray-400 text-sm">Choose from library</p>
            </button>
          </div>
        </div>

        {imageMode === 'upload' && (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-electric-purple bg-electric-purple/10' : 'border-gray-600 hover:border-electric-purple'
            }`}
          >
            <input {...getInputProps()} />
            <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-300 mb-2">
              {isDragActive ? 'Drop images here' : 'Drag & drop images here, or click to select'}
            </p>
            <p className="text-sm text-gray-500">JPG, PNG, WEBP • Max 10 images</p>
          </div>
        )}

        {imageMode === 'cartoon' && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-6">
              <h4 className="text-white font-medium mb-3">AI Cartoon Style</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {cartoonStyles.map((style, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCartoonStyle(style)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      selectedCartoonStyle === style
                        ? 'border-neon-pink bg-neon-pink/20'
                        : 'border-gray-600 hover:border-neon-pink'
                    }`}
                  >
                    <div className="text-2xl mb-1">{style.emoji}</div>
                    <p className="text-white text-sm">{style.name}</p>
                  </button>
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-3">AI will generate {selectedCartoonStyle?.name.toLowerCase()} style images based on your script</p>
            </div>
          </div>
        )}

        {imageMode === 'stock' && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-6">
              <h4 className="text-white font-medium mb-3">Stock Image Themes</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {stockImageThemes.map((theme, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedStockTheme(theme)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      selectedStockTheme === theme
                        ? 'border-bright-cyan bg-bright-cyan/20'
                        : 'border-gray-600 hover:border-bright-cyan'
                    }`}
                  >
                    <div className="text-2xl mb-1">{theme.emoji}</div>
                    <p className="text-white text-sm">{theme.name}</p>
                  </button>
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-3">We'll select the best {selectedStockTheme?.name.toLowerCase()} images for your video</p>
            </div>
          </div>
        )}
        
        {videoData.images.length > 0 && imageMode === 'upload' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
            {videoData.images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={URL.createObjectURL(image)}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 p-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <XMarkIcon className="h-3 w-3 text-white" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section C - Upload Audio */}
      <div className="glass-morphism p-8 rounded-2xl">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <MusicalNoteIcon className="h-6 w-6 text-bright-cyan mr-2" />
          Upload Your Audio
        </h3>
        
        <div
          {...getAudioRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors mb-4 ${
            isDragActive ? 'border-bright-cyan bg-bright-cyan/10' : 'border-gray-600 hover:border-bright-cyan'
          }`}
        >
          <input {...getAudioInputProps()} />
          <MusicalNoteIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-300 text-sm">
            {isDragActive ? 'Drop audio here' : 'Upload your own audio file'}
          </p>
        </div>

        <div className="mb-4">
          <p className="text-white font-medium mb-3">OR choose from trending music library:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto custom-scrollbar">
            {musicLibrary.map((music, index) => (
              <div
                key={index}
                onClick={() => selectMusic(music)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  selectedMusic?.id === music.id
                    ? 'bg-bright-cyan/20 border border-bright-cyan'
                    : 'bg-white/5 hover:bg-white/10 border border-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium truncate">{music.tags || 'Unknown Track'}</p>
                    <p className="text-gray-400 text-xs">{music.category || 'Unknown'}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20"
                  >
                    <PlayIcon className="h-4 w-4 text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {audioPreview && (
          <div className="bg-white/5 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlayingPreview(!isPlayingPreview)}
                  className="p-2 rounded-full bg-electric-purple hover:bg-electric-purple/80"
                >
                  {isPlayingPreview ? (
                    <PauseIcon className="h-4 w-4 text-white" />
                  ) : (
                    <PlayIcon className="h-4 w-4 text-white" />
                  )}
                </button>
                <div>
                  <p className="text-white text-sm">Audio Preview</p>
                  <p className="text-gray-400 text-xs">Selected track</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <SpeakerWaveIcon className="h-4 w-4 text-gray-400" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="70"
                  className="w-20"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section D - Voice Over */}
      <div className="glass-morphism p-8 rounded-2xl">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <MicrophoneIcon className="h-6 w-6 text-electric-purple mr-2" />
          Voice Over
        </h3>
        
        <div className="space-y-4">
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                checked={videoData.voiceSettings.useAI}
                onChange={() => setVideoData(prev => ({
                  ...prev,
                  voiceSettings: { ...prev.voiceSettings, useAI: true }
                }))}
                className="mr-2"
              />
              <span className="text-white">Use AI Voice</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                checked={!videoData.voiceSettings.useAI && !!videoData.audioFile}
                onChange={() => setVideoData(prev => ({
                  ...prev,
                  voiceSettings: { ...prev.voiceSettings, useAI: false }
                }))}
                className="mr-2"
              />
              <span className="text-white">Use My Voice</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                checked={!videoData.voiceSettings.useAI && !videoData.audioFile}
                onChange={() => setVideoData(prev => ({
                  ...prev,
                  voiceSettings: { ...prev.voiceSettings, useAI: false }
                }))}
                className="mr-2"
              />
              <span className="text-white">No Voice</span>
            </label>
          </div>

          {videoData.voiceSettings.useAI && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">AI Voice Options</label>
                <select
                  value={videoData.voiceSettings.voiceType}
                  onChange={(e) => setVideoData(prev => ({
                    ...prev,
                    voiceSettings: { ...prev.voiceSettings, voiceType: e.target.value }
                  }))}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                >
                  {videoService.getVoiceOptions().map(voice => (
                    <option key={voice.id} value={voice.id}>{voice.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => {}}
                  className="btn-secondary px-4 py-2 flex items-center"
                >
                  <PlayIcon className="h-4 w-4 mr-2" />
                  Preview Voice
                </button>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-300">Speed:</span>
                  <select
                    value={videoData.voiceSettings.speed}
                    onChange={(e) => setVideoData(prev => ({
                      ...prev,
                      voiceSettings: { ...prev.voiceSettings, speed: parseFloat(e.target.value) }
                    }))}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
                  >
                    <option value="0.8">Slow</option>
                    <option value="1.0">Normal</option>
                    <option value="1.2">Fast</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold gradient-text text-center mb-8">Choose Video Style</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {videoStyles.map((style) => (
          <motion.div
            key={style.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setVideoData(prev => ({ ...prev, videoStyle: style.name }))}
            className={`glass-morphism p-6 rounded-2xl cursor-pointer card-hover border-2 ${
              videoData.videoStyle === style.name ? 'border-electric-purple' : 'border-transparent'
            }`}
          >
            <div className="text-3xl mb-3">{style.emoji}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{style.name}</h3>
            <p className="text-sm text-gray-400">{style.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold gradient-text text-center mb-8">Caption Style</h2>
      
      <div className="glass-morphism p-8 rounded-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Caption Style</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {captionStyles.map((style) => (
              <button
                key={style}
                onClick={() => setVideoData(prev => ({
                  ...prev,
                  captionStyle: { ...prev.captionStyle, style }
                }))}
                className={`p-3 rounded-lg border-2 transition-all ${
                  videoData.captionStyle.style === style
                    ? 'border-electric-purple bg-electric-purple/20'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">Font Size</label>
            <div className="space-y-2">
              {fontSizes.map((size) => (
                <label key={size} className="flex items-center">
                  <input
                    type="radio"
                    checked={videoData.captionStyle.fontSize === size}
                    onChange={() => setVideoData(prev => ({
                      ...prev,
                      captionStyle: { ...prev.captionStyle, fontSize: size }
                    }))}
                    className="mr-2"
                  />
                  <span className="text-white">{size}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">Position</label>
            <div className="space-y-2">
              {positions.map((position) => (
                <label key={position} className="flex items-center">
                  <input
                    type="radio"
                    checked={videoData.captionStyle.position === position}
                    onChange={() => setVideoData(prev => ({
                      ...prev,
                      captionStyle: { ...prev.captionStyle, position }
                    }))}
                    className="mr-2"
                  />
                  <span className="text-white">{position}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">Animation</label>
            <div className="space-y-2">
              {animations.map((animation) => (
                <label key={animation} className="flex items-center">
                  <input
                    type="radio"
                    checked={videoData.captionStyle.animation === animation}
                    onChange={() => setVideoData(prev => ({
                      ...prev,
                      captionStyle: { ...prev.captionStyle, animation }
                    }))}
                    className="mr-2"
                  />
                  <span className="text-white">{animation}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderStep5 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold gradient-text text-center mb-8">Video Length</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
        {[15, 30, 60, 90, 180].map((duration) => (
          <button
            key={duration}
            onClick={() => setVideoData(prev => ({ ...prev, duration }))}
            className={`glass-morphism p-6 rounded-2xl card-hover border-2 ${
              videoData.duration === duration ? 'border-electric-purple' : 'border-transparent'
            }`}
          >
            <ClockIcon className="h-8 w-8 text-electric-purple mb-2 mx-auto" />
            <div className="text-lg font-semibold text-white">{duration < 60 ? `${duration}s` : `${duration/60}m`}</div>
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep6 = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold gradient-text text-center mb-8">Advanced Options</h2>
      
      <div className="glass-morphism p-8 rounded-2xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
            <select
              value={videoData.advanced.aspectRatio}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, aspectRatio: e.target.value }
              }))}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
            >
              <option value="9:16">9:16 (TikTok)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="16:9">16:9 (YouTube)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Video Quality</label>
            <select
              value={videoData.advanced.quality}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, quality: e.target.value }
              }))}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
            >
              <option value="HD 1080p">HD 1080p</option>
              <option value="FHD">Full HD</option>
              <option value="4K">4K Ultra HD</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Color Filter</label>
            <select
              value={videoData.advanced.colorFilter}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, colorFilter: e.target.value }
              }))}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
            >
              <option value="None">None</option>
              <option value="Warm">Warm</option>
              <option value="Cool">Cool</option>
              <option value="Vintage">Vintage</option>
              <option value="Bright">Bright</option>
              <option value="Dark">Dark</option>
              <option value="Dramatic">Dramatic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Speed</label>
            <select
              value={videoData.advanced.speed}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, speed: parseFloat(e.target.value) }
              }))}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
            >
              <option value="0.5">0.5x</option>
              <option value="1.0">1x</option>
              <option value="1.5">1.5x</option>
              <option value="2.0">2x</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={videoData.advanced.watermark}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, watermark: e.target.checked }
              }))}
              className="mr-2"
            />
            <span className="text-white">Add VIRALGEN watermark</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={videoData.advanced.intro}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, intro: e.target.checked }
              }))}
              className="mr-2"
            />
            <span className="text-white">Add intro</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={videoData.advanced.outro}
              onChange={(e) => setVideoData(prev => ({
                ...prev,
                advanced: { ...prev.advanced, outro: e.target.checked }
              }))}
              className="mr-2"
            />
            <span className="text-white">Add outro</span>
          </label>
        </div>
      </div>
    </motion.div>
  );

  const renderGenerationStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <div className="glass-morphism p-12 rounded-3xl max-w-2xl mx-auto">
        <RocketLaunchIcon className="h-16 w-16 text-electric-purple mx-auto mb-6 animate-bounce" />
        
        <h2 className="text-3xl font-bold gradient-text mb-4">
          {isGenerating ? 'Creating Your Viral Video' : 'Ready to Generate?'}
        </h2>
        
        {isGenerating ? (
          <div className="space-y-6">
            <div className="text-xl text-gray-300">{generationStatus}</div>
            
            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-electric-purple to-neon-pink"
                style={{ width: `${generationProgress}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${generationProgress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            
            <div className="text-sm text-gray-400">
              {Math.round(generationProgress)}% Complete
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-gray-300">
              Your video is ready to be generated with all the settings you've chosen.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateVideo}
              className="btn-primary text-lg px-8 py-4 inline-flex items-center mx-auto"
            >
              <SparklesIcon className="h-5 w-5 mr-2" />
              ✨ Generate My Viral Video
            </motion.button>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setCurrentStep(5)}
                className="btn-secondary px-6 py-2"
              >
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <audio ref={audioRef} onPlay={() => setIsPlayingPreview(true)} onEnded={() => setIsPlayingPreview(false)} />
      
      <div className="max-w-6xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center">
                <div className={`step-indicator ${
                  currentStep === step.number ? 'active' : 
                  currentStep > step.number ? 'completed' : ''
                }`}>
                  {currentStep > step.number ? '✓' : step.number}
                </div>
                {step.number < steps.length && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    currentStep > step.number ? 'bg-green-500' : 'bg-gray-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-3xl mx-auto mt-4">
            {steps.map((step) => (
              <div key={step.number} className="text-xs text-gray-400 text-center" style={{ width: '16.66%' }}>
                {step.title}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
          {currentStep === 6 && renderStep6()}
        </AnimatePresence>

        {/* Navigation Buttons */}
        {currentStep > 1 && currentStep <= 6 && !isGenerating && (
          <div className="flex justify-between mt-12">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              className="btn-secondary px-6 py-3"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Previous
            </button>
            
            {currentStep < 6 && (
              <button
                onClick={() => setCurrentStep(Math.min(7, currentStep + 1))}
                className="btn-primary px-6 py-3"
              >
                Next
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </button>
            )}
            
            {currentStep === 6 && (
              <button
                onClick={() => setCurrentStep(7)}
                className="btn-primary px-6 py-3"
              >
                Generate Video
                <RocketLaunchIcon className="h-4 w-4 ml-2" />
              </button>
            )}
          </div>
        )}

        {/* Generation Step */}
        {currentStep === 7 && renderGenerationStep()}
      </div>
    </div>
  );
};

export default CreateVideo;
