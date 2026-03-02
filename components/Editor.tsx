import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { EditorTool } from '../types';
import { 
    AdjustIcon, 
    CropIcon, 
    EraseIcon, 
    MagicIcon, 
    TextIcon,
    // Import new icons for AI tools
    EnhanceIcon,
    BackgroundRemovalIcon,
    ColorizeIcon
} from '../assets/icons';

interface EditorProps {
  image: { src: string; name: string };
  onReset: () => void;
}

const Editor: React.FC<EditorProps> = ({ image }) => {
  const [activeTool, setActiveTool] = useState<EditorTool>(EditorTool.MAGIC);
  const [prompt, setPrompt] = useState('');
  const [currentImage, setCurrentImage] = useState<string>(image.src);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // State for cropping
  const [crop, setCrop] = useState<{ x: number, y: number, width: number, height: number } | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const cropContainerRef = useRef<HTMLDivElement>(null);
  const startPos = useRef<{ x: number; y: number } | null>(null);


  // Reset image state if the source image prop changes (e.g., new upload)
  useEffect(() => {
    setCurrentImage(image.src);
    setCrop(null); // Reset crop on new image
  }, [image.src]);

  // When tool changes away from CROP, cancel any active crop
  useEffect(() => {
    if (activeTool !== EditorTool.CROP) {
        setCrop(null);
    }
  }, [activeTool]);


  const handleAiRequest = useCallback(async (aiPrompt: string) => {
    if (!aiPrompt || !currentImage) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      
      const base64ImageData = currentImage.split(',')[1];
      const mimeType = currentImage.match(/data:(.*);base64,/)?.[1] || 'image/jpeg';
      
      const imagePart = {
        inlineData: {
          data: base64ImageData,
          mimeType: mimeType,
        },
      };

      const textPart = {
        text: aiPrompt,
      };

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [imagePart, textPart],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      let foundImage = false;
      if (response.candidates && response.candidates.length > 0) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64ImageBytes: string = part.inlineData.data;
              const newMimeType = part.inlineData.mimeType;
              setCurrentImage(`data:${newMimeType};base64,${base64ImageBytes}`);
              foundImage = true;
              break; 
            }
          }
      }

      if (!foundImage) {
        setError("The AI didn't return an image. Please try a different prompt.");
      }

    } catch (err) {
      console.error(err);
      setError('An error occurred while editing the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [currentImage]);
  
  // Crop event handlers
    const handleCropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.button !== 0) return; // Only allow left-click
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        startPos.current = { x, y };
        setIsDrawing(true);
        setCrop({ x, y, width: 0, height: 0 });
    };

    const handleCropMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDrawing || !startPos.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        
        const currentX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const currentY = Math.max(0, Math.min(e.clientY - rect.top, rect.height));

        const newX = Math.min(currentX, startPos.current.x);
        const newY = Math.min(currentY, startPos.current.y);
        const newWidth = Math.abs(currentX - startPos.current.x);
        const newHeight = Math.abs(currentY - startPos.current.y);

        setCrop({
            x: newX,
            y: newY,
            width: newWidth,
            height: newHeight,
        });
    };

    const handleCropMouseUp = () => {
        setIsDrawing(false);
        startPos.current = null;
        if (crop && (crop.width < 10 || crop.height < 10)) {
            setCrop(null);
        }
    };

    const handleConfirmCrop = () => {
        if (!crop || !imageRef.current || crop.width < 1 || crop.height < 1) return;

        const image = imageRef.current;
        const canvas = document.createElement('canvas');
        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        
        canvas.width = crop.width * scaleX;
        canvas.height = crop.height * scaleY;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(
          image,
          crop.x * scaleX,
          crop.y * scaleY,
          crop.width * scaleX,
          crop.height * scaleY,
          0,
          0,
          canvas.width,
          canvas.height
        );

        const mimeType = currentImage.match(/data:(.*);base64,/)?.[1] || 'image/png';
        const newImageDataUrl = canvas.toDataURL(mimeType);
        setCurrentImage(newImageDataUrl);
        setCrop(null);
    };

    const handleCancelCrop = () => {
        setCrop(null);
    };

  const tools = [
    { id: EditorTool.MAGIC, icon: MagicIcon, name: 'AI Tools' },
    { id: EditorTool.CROP, icon: CropIcon, name: 'Crop' },
    { id: EditorTool.ADJUST, icon: AdjustIcon, name: 'Adjust' },
    { id: EditorTool.ERASE, icon: EraseIcon, name: 'Erase' },
    { id: EditorTool.TEXT, icon: TextIcon, name: 'Text' },
  ];
  
  const AiToolButton = ({ icon: Icon, label, onClick, disabled }: { icon: React.FC<any>, label: string, onClick: () => void, disabled: boolean }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="flex flex-col items-center gap-2 p-3 rounded-lg bg-gray-900 hover:bg-indigo-600 transition-colors duration-200 disabled:bg-gray-700 disabled:cursor-not-allowed disabled:text-gray-500 text-gray-300 w-full"
    >
        <Icon className="w-6 h-6" />
        <span className="text-xs font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col lg:flex-row w-full h-full max-w-7xl mx-auto p-4 gap-4 flex-grow">
      {/* Sidebar */}
      <aside className="w-full lg:w-16 bg-gray-800 rounded-lg flex lg:flex-col items-center justify-center p-2 lg:p-0">
        <nav className="flex lg:flex-col gap-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`p-3 rounded-lg transition-colors duration-200 ${
                activeTool === tool.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
              title={tool.name}
            >
              <tool.icon className="w-6 h-6" />
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-gray-800 rounded-lg overflow-hidden">
        {/* Image Display */}
        <div className="flex-1 flex items-center justify-center p-4 bg-black/20 relative min-h-[300px]">
          {isLoading && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10">
              <div className="w-16 h-16 border-4 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>
              <p className="text-white mt-4 text-lg">AI is working its magic...</p>
            </div>
          )}
          <div
              ref={cropContainerRef}
              className="relative"
              style={{
                  cursor: activeTool === EditorTool.CROP ? 'crosshair' : 'default',
                  display: 'inline-block',
                  lineHeight: 0,
              }}
              onMouseDown={activeTool === EditorTool.CROP ? handleCropMouseDown : undefined}
              onMouseMove={activeTool === EditorTool.CROP ? handleCropMouseMove : undefined}
              onMouseUp={activeTool === EditorTool.CROP ? handleCropMouseUp : undefined}
              onMouseLeave={activeTool === EditorTool.CROP ? handleCropMouseUp : undefined}
          >
              <img
                  ref={imageRef}
                  src={currentImage}
                  alt={image.name}
                  className="max-w-full max-h-full object-contain rounded-md"
                  style={{ 
                      maxHeight: 'calc(100vh - 250px)',
                      pointerEvents: activeTool === EditorTool.CROP ? 'none' : 'auto'
                  }}
                  onDragStart={(e) => e.preventDefault()}
              />
              {activeTool === EditorTool.CROP && crop && crop.width > 0 && crop.height > 0 && (
                  <div
                      className="absolute pointer-events-none"
                      style={{
                          left: crop.x,
                          top: crop.y,
                          width: crop.width,
                          height: crop.height,
                          border: '1px dashed rgba(255, 255, 255, 0.7)',
                          boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
                      }}
                  />
              )}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-gray-800 border-t border-gray-700 p-4 min-h-[150px]">
          <h3 className="text-xl font-semibold mb-4 text-white">
            {tools.find(t => t.id === activeTool)?.name}
          </h3>
          {activeTool === EditorTool.MAGIC && (
            <div className="space-y-4">
               <div>
                <p className="text-sm text-gray-400 mb-2">One-Click Tools</p>
                 <div className="grid grid-cols-3 gap-2">
                    <AiToolButton 
                        icon={EnhanceIcon} 
                        label="Enhance" 
                        disabled={isLoading}
                        onClick={() => handleAiRequest("As a professional photo editor, enhance this image's overall quality. Adjust brightness and contrast for optimal balance, increase sharpness to bring out fine details, and enrich color saturation for vibrancy, ensuring the final result looks natural and realistic.")}
                    />
                    <AiToolButton 
                        icon={BackgroundRemovalIcon} 
                        label="Remove BG" 
                        disabled={isLoading}
                        onClick={() => handleAiRequest("Act as a professional photo editor with expertise in background removal. Perfectly mask the main subject of this image and make the background transparent.")}
                    />
                    <AiToolButton 
                        icon={ColorizeIcon} 
                        label="Colorize" 
                        disabled={isLoading}
                        onClick={() => handleAiRequest("Act as a photo restoration expert. Colorize this black and white photograph with historically accurate and realistic colors. Pay close attention to skin tones, clothing, and environmental details to bring the image to life.")}
                    />
                 </div>
               </div>

              <div>
                <p className="text-sm text-gray-400 mb-2 mt-4">Custom Edit</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'add a llama next to the image'"
                    className="flex-1 bg-gray-900 border border-gray-700 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    disabled={isLoading}
                  />
                  <button
                    onClick={() => handleAiRequest(prompt)}
                    disabled={isLoading || !prompt}
                    className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    Apply
                  </button>
                </div>
              </div>
               {error && <p className="text-red-400 mt-2">{error}</p>}
            </div>
          )}
           {activeTool === EditorTool.CROP && (
                <div className="flex flex-col items-center justify-center h-full">
                    {!crop || crop.width < 10 || crop.height < 10 ? (
                        <p className="text-sm text-center text-gray-400">
                            Click and drag on the image to select an area.
                        </p>
                    ) : (
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={handleCancelCrop}
                                className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-700 transition-colors duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmCrop}
                                className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors duration-200"
                            >
                                Apply Crop
                            </button>
                        </div>
                    )}
                </div>
            )}
           {(activeTool === EditorTool.ADJUST || activeTool === EditorTool.ERASE || activeTool === EditorTool.TEXT) && (
             <div className="text-center text-gray-500">
               <p>This feature is not yet implemented.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Editor;
