'use client';

import { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';

interface ImageUploaderProps {
  onImageUpload: (imageUrl: string) => void;
  currentImage?: string;
}

export function ImageUploader({ onImageUpload, currentImage }: ImageUploaderProps) {
  // Use the fixed image from public/images as default
  const defaultImage = '/images/image.jpeg';
  const [preview, setPreview] = useState<string | null>(currentImage || defaultImage);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onImageUpload(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const clearImage = () => {
    // Reset to default image instead of clearing
    setPreview(defaultImage);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onImageUpload(defaultImage);
  };

  return (
    <div className="w-full space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all ${
          isDragging
            ? 'border-primary bg-primary/5 scale-105'
            : 'border-primary/30 hover:border-primary/60'
        }`}
      >
        {preview ? (
          <div className="relative aspect-square rounded-xl overflow-hidden">
            <Image
              src={preview}
              alt="Profile preview"
              fill
              className="object-cover"
              priority
              onError={() => {
                // Fallback if image fails to load
                setPreview('https://via.placeholder.com/400x400/FF1493/FFFFFF?text=Image');
              }}
            />
            <button
              onClick={clearImage}
              className="absolute top-2 right-2 p-2 bg-destructive/80 hover:bg-destructive rounded-full transition-colors z-10"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <Upload className="w-12 h-12 mx-auto mb-3 text-primary/60" />
            <p className="text-foreground font-semibold mb-1">
              Drop your photo here or click to browse
            </p>
            <p className="text-sm text-muted-foreground">
              Supports JPG, PNG, GIF, WebP (Max 5MB)
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          onClick={() => setIsDragging(false)}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 w-full h-full cursor-pointer"
        />
      </div>

      {preview && preview !== defaultImage && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors font-medium"
        >
          Change Photo
        </button>
      )}
      
      {/* Show reset button if image is not default */}
      {preview && preview !== defaultImage && (
        <button
          onClick={clearImage}
          className="w-full px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors font-medium"
        >
          Reset to Default Image
        </button>
      )}
    </div>
  );
}