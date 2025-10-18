import React, { useState, useRef, useEffect, ChangeEvent, DragEvent } from "react";
import { UploadCloud, FileDown, Eye, Download, X, File, Image, Video, Music } from "lucide-react";

interface FileItem {
  id: string;
  file?: File;
  name: string;
  size: number;
  type: string;
  url?: string;
  uploading?: boolean;
  progress?: number;
}

interface FileInputProps {
  className?: string;
  label?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helpText?: string;
  maxSizeMB?: number;
  maxFiles?: number;
  acceptText?: string;
  uploading?: boolean;
  modelValue?: FileItem[] | FileList | File | null;
  onChange?: (files: FileItem[] | FileItem | null) => void;
  onFileAdd?: (file: FileItem) => void;
  onFileRemove?: (file: FileItem) => void;
  onFileError?: (error: string) => void;
}

const FileInput: React.FC<FileInputProps> = ({
  className = "",
  label,
  accept,
  multiple = false,
  disabled = false,
  required = false,
  error,
  helpText,
  maxSizeMB = 10,
  maxFiles = 10,
  acceptText,
  uploading = false,
  modelValue,
  onChange,
  onFileAdd,
  onFileRemove,
  onFileError,
}) => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewFileUrl, setPreviewFileUrl] = useState<string>("");
  const [previewFileItem, setPreviewFileItem] = useState<FileItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Generate unique file ID
  const generateFileId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // File type icon component
  const getFileIcon = (file: FileItem) => {
    const type = file.type.split("/")[0];

    switch (type) {
      case "image":
        return <Image className="h-8 w-8 text-gray-400" />;
      case "video":
        return <Video className="h-8 w-8 text-gray-400" />;
      case "audio":
        return <Music className="h-8 w-8 text-gray-400" />;
      default:
        return <File className="h-8 w-8 text-gray-400" />;
    }
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Check if file type is accepted
  const isFileTypeAccepted = (file: File, accept: string): boolean => {
    const acceptTypes = accept.split(",").map((type) => type.trim());

    return acceptTypes.some((type) => {
      if (type.startsWith(".")) {
        // Extension check
        return file.name.toLowerCase().endsWith(type.toLowerCase());
      } else {
        // MIME type check
        return file.type.match(new RegExp(type.replace("*", ".*")));
      }
    });
  };

  // Handle file selection
  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const input = event.target;
    if (input.files && input.files.length > 0) {
      processFiles(Array.from(input.files));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Process selected files
  const processFiles = (fileList: File[]) => {
    if (disabled) return;

    if (maxFiles && files.length + fileList.length > maxFiles) {
      const errorMsg = `Maximum ${maxFiles} files allowed`;
      onFileError && onFileError(errorMsg);
      return;
    }

    const newFiles: FileItem[] = [];

    for (const file of fileList) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        const errorMsg = `File "${file.name}" exceeds maximum size of ${maxSizeMB}MB`;
        onFileError && onFileError(errorMsg);
        continue;
      }

      if (accept && !isFileTypeAccepted(file, accept)) {
        const errorMsg = `File type not allowed for "${file.name}"`;
        onFileError && onFileError(errorMsg);
        continue;
      }

      const fileItem: FileItem = {
        id: generateFileId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        uploading,
        progress: 0,
      };

      newFiles.push(fileItem);
    }

    if (newFiles.length > 0) {
      const updatedFiles = [...files, ...newFiles];
      setFiles(updatedFiles);
      newFiles.forEach((file) => onFileAdd && onFileAdd(file));
      updateModelValue(updatedFiles);
    }
  };

  // Update model value
  const updateModelValue = (updatedFiles: FileItem[]) => {
    if (multiple) {
      onChange && onChange(updatedFiles);
    } else {
      const file = updatedFiles.length > 0 ? updatedFiles[0] : null;
      // Pass the FileItem object, not the underlying File, to match onChange type
      onChange && onChange(file);
    }
  };

  // Remove file
  const removeFile = (index: number) => {
    if (disabled) return;
    const removedFile = files[index];
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
    onFileRemove && onFileRemove(removedFile);
    updateModelValue(updatedFiles);
  };

  // Preview file (for images)
  const previewFile = (file: FileItem) => {
    if (file.url) {
      setPreviewFileUrl(file.url);
    } else if (file.file) {
      setPreviewFileUrl(URL.createObjectURL(file.file));
    }
    setPreviewFileItem(file);
    setShowPreviewModal(true);
  };

  // Download file
  const downloadFile = (file: FileItem) => {
    if (file.url) {
      window.open(file.url, "_blank");
    } else if (file.file) {
      const url = URL.createObjectURL(file.file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  // Download preview file
  const downloadPreviewFile = () => {
    if (previewFileItem) {
      downloadFile(previewFileItem);
    }
  };

  // Check if file is an image
  const isImageFile = (file: FileItem): boolean => {
    return file.type.startsWith("image/");
  };

  // Drag and drop handlers
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.preventDefault();
    setIsDragOver(false);

    const droppedFiles = event.dataTransfer?.files;
    if (droppedFiles && droppedFiles.length > 0) {
      processFiles(Array.from(droppedFiles));
    }
  };

  // Initialize from modelValue
  useEffect(() => {
    if (modelValue) {
      if (modelValue instanceof FileList) {
        processFiles(Array.from(modelValue));
      } else if (modelValue instanceof File) {
        processFiles([modelValue as FileItem | any]);
      } else if (Array.isArray(modelValue)) {
        // Defensive check: ensure array elements are FileItem
        if (modelValue.length > 0 && typeof modelValue[0] === 'object' && 'id' in modelValue[0]) {
          setFiles([...modelValue]);
        } else {
          // If not FileItem array, clear files to avoid type issues
          setFiles([]);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelValue]);

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {label && (
        <label htmlFor="fileinput" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Drop Zone */}
      <div
        id="fileinput"
        className={`relative border-2 border-dashed rounded-lg p-6 transition-all duration-200 cursor-pointer ${
          disabled
            ? "border-border bg-background cursor-not-allowed opacity-60"
            : isDragOver
            ? "border-border bg-background"
            : error
            ? "border-red-600 bg-red-200"
            : "border-border"
        }`}
        onClick={() => !disabled && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Input (hidden) */}
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileSelect}
        />

        {/* Drop Zone Content */}
        <div className="text-center">
          {/* Icon */}
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-background border border-border mb-3">
            {!isDragOver ? (
              <UploadCloud className="h-6 w-6" />
            ) : (
              <FileDown className="h-6 w-6" />
            )}
          </div>

          {/* Text Content */}
          <div className="flex flex-col items-center justify-center text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <span className="relative rounded-md bg-muted font-medium p-2 px-3 hover:bg-muted/80">
                Upload a file
              </span>
              <span className="ml-1">or drag and drop</span>
            </div>
            <p className="text-xs mt-1">
              {acceptText || `${accept || "Any file"} up to ${maxSizeMB}MB`}
            </p>
          </div>

          {/* Loading State */}
          {uploading && (
            <div className="mt-3">
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-border border-t-transparent"></div>
                <span className="text-sm">Uploading...</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

      {/* Help Text */}
      {helpText && !error && <p className="mt-1 text-sm">{helpText}</p>}

      {/* File List */}
      {files.length > 0 && (
        <div className="mt-4 space-y-3">
          {files.map((file, index) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
            >
              {/* File Info */}
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                {/* File Icon */}
                <div className="flex-shrink-0">{getFileIcon(file)}</div>

                {/* File Details */}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)}
                    {file.type && <> • {file.type}</>}
                  </p>
                  {/* Upload Progress */}
                  {file.uploading && (
                    <div className="mt-1 w-full bg-background rounded-full h-1.5">
                      <div
                        className="bg-primary h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${file.progress || 0}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-3">
                {/* Preview Button (for images) */}
                {isImageFile(file) && (
                  <button
                    type="button"
                    className="p-1 hover:text-primary transition-colors duration-200 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      previewFile(file);
                    }}
                    title="Preview"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                )}

                {/* Download Button (for existing files) */}
                {file.url && (
                  <button
                    type="button"
                    className="p-1 hover:text-green-600 transition-colors duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadFile(file);
                    }}
                    title="Download"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                )}

                {/* Remove Button */}
                <button
                  type="button"
                  className="p-1 hover:text-red-600 transition-colors duration-200 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(index);
                  }}
                  disabled={disabled}
                  title="Remove"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Preview Modal */}
      {showPreviewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowPreviewModal(false)}
        >
          <div
            className="bg-background rounded-lg max-w-4xl max-h-[24rem] p-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {previewFileUrl && (
              <img
                src={previewFileUrl}
                alt="Preview"
                className="max-w-full max-h-96 object-contain rounded-lg"
              />
            )}
            <div className="mt-4 flex space-x-3">
              <button
                className="px-4 py-2 border border-border rounded hover:bg-primary/10 cursor-pointer"
                onClick={() => setShowPreviewModal(false)}
              >
                Close
              </button>
              <button
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
                onClick={downloadPreviewFile}
              >
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileInput;
