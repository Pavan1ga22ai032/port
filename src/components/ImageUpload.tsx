import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImageSelect: (base64: string) => void;
  currentImage?: string;
  className?: string;
  placeholder?: string;
  circular?: boolean;
}

export function ImageUpload({ 
  onImageSelect, 
  currentImage, 
  className = '', 
  placeholder = 'Upload Image',
  circular = false 
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size should be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageSelect(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelect('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`cursor-pointer transition-all duration-200 ${
          circular 
            ? 'w-24 h-24 md:w-32 md:h-32 rounded-full' 
            : 'w-full min-h-[200px] md:min-h-[250px] rounded-lg'
        } border-2 border-dashed border-gray-300 hover:border-blue-400 bg-gray-50 hover:bg-blue-50 flex items-center justify-center relative overflow-hidden group`}
      >
        {currentImage ? (
          <>
            <img 
              src={currentImage} 
              alt="Uploaded" 
              className={`w-full h-full object-cover ${circular ? 'rounded-full' : 'rounded-lg'}`}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <button
                onClick={removeImage}
                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="text-center p-2 md:p-4">
            <div className="flex flex-col items-center space-y-2">
              {circular ? (
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <ImageIcon className="text-gray-400" size={24} />
                </div>
              ) : (
                <Upload className="text-gray-400" size={24} />
              )}
              <span className="text-xs md:text-sm text-gray-600 font-medium">{placeholder}</span>
              <span className="text-xs text-gray-400">Click to browse</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}