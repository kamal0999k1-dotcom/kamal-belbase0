
import React, { useState, useCallback } from 'react';
import { UploadIcon } from '../assets/icons';

interface UploaderProps {
  onImageUpload: (file: File) => void;
}

const Uploader: React.FC<UploaderProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDragEvents = useCallback((e: React.DragEvent<HTMLDivElement>, dragging: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(dragging);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    handleDragEvents(e, false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  }, [handleDragEvents, onImageUpload]);

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div 
        className={`relative border-4 border-dashed rounded-xl transition-all duration-300 ${isDragging ? 'border-indigo-400 bg-gray-800' : 'border-gray-600 bg-gray-800/50'}`}
        onDragEnter={(e) => handleDragEvents(e, true)}
        onDragLeave={(e) => handleDragEvents(e, false)}
        onDragOver={(e) => handleDragEvents(e, true)}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center p-16 space-y-6">
          <UploadIcon className="w-20 h-20 text-gray-500" />
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">Drag & Drop your image here</h2>
            <p className="text-gray-400 mt-2">or</p>
          </div>
          <label htmlFor="file-upload" className="cursor-pointer px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200">
            Browse Files
          </label>
          <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
        </div>
        <p className="text-center text-gray-500 pb-4 text-sm">Supports: JPG, PNG, WEBP</p>
      </div>
    </div>
  );
};

export default Uploader;
