// src/pages/Application/steps/Step5_Documents.jsx
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, File, X, Image, FileText, Check, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Step5_Documents = ({ formData, updateFormData }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  
  const fileInputs = {
    passportPhoto: useRef(null),
    passportScan: useRef(null),
    hotelBooking: useRef(null),
    invitationLetter: useRef(null),
    yellowFeverCert: useRef(null),
  };

  const documentTypes = [
    {
      id: 'passportPhoto',
      label: 'Passport Photo',
      description: 'Recent passport-style photo (JPG, PNG)',
      accept: 'image/*',
      maxSize: 2,
      icon: <Image className="w-6 h-6" />,
      required: true,
    },
    {
      id: 'passportScan',
      label: 'Passport Bio-data Page',
      description: 'Scan of your passport photo page (PDF, JPG)',
      accept: '.pdf,image/*',
      maxSize: 5,
      icon: <FileText className="w-6 h-6" />,
      required: true,
    },
    {
      id: 'hotelBooking',
      label: 'Hotel Booking Confirmation',
      description: 'Proof of accommodation (PDF)',
      accept: '.pdf',
      maxSize: 5,
      icon: <File className="w-6 h-6" />,
      required: false,
    },
    {
      id: 'invitationLetter',
      label: 'Invitation Letter',
      description: 'If staying with host (PDF)',
      accept: '.pdf',
      maxSize: 5,
      icon: <File className="w-6 h-6" />,
      required: false,
    },
    {
      id: 'yellowFeverCert',
      label: 'Yellow Fever Certificate',
      description: 'If required for your travel (PDF)',
      accept: '.pdf',
      maxSize: 5,
      icon: <File className="w-6 h-6" />,
      required: false,
    },
  ];

  const handleFileUpload = async (docId, file) => {
    if (!file) return;

    // Validate file size
    const docType = documentTypes.find(d => d.id === docId);
    if (file.size > docType.maxSize * 1024 * 1024) {
      toast.error(`File size exceeds ${docType.maxSize}MB limit`);
      return;
    }

    setUploading(true);
    setUploadProgress(prev => ({ ...prev, [docId]: 0 }));

    try {
      // Simulate upload - In production, upload to Cloudinary/AWS S3
      const formDataObj = new FormData();
      formDataObj.append('file', file);
      formDataObj.append('type', docId);

      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setUploadProgress(prev => ({ ...prev, [docId]: i }));
      }

      const mockUrl = URL.createObjectURL(file);
      
      updateFormData({ [`${docId}Url`]: mockUrl });

      toast.success(`${docType.label} uploaded successfully!`);
    } catch (error) {
      toast.error(`Failed to upload ${docType.label}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e, docId) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(docId, file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const removeFile = (docId) => {
    updateFormData({ [`${docId}Url`]: '' });
    if (fileInputs[docId]) {
      fileInputs[docId].current.value = '';
    }
    toast.success('File removed');
  };

  const getFileUrl = (docId) => {
    return formData[`${docId}Url`] || '';
  };

  const getFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-text-primary">Documents Upload</h2>
        <p className="text-text-secondary text-sm">
          Upload your supporting documents for the eTA application
        </p>
      </div>

      <div className="space-y-4">
        {documentTypes.map((docType) => {
          const fileUrl = getFileUrl(docType.id);
          const progress = uploadProgress[docType.id] || 0;
          const isUploaded = !!fileUrl;

          return (
            <div
              key={docType.id}
              className="glass rounded-lg border border-glass-border overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`
                      p-2 rounded-lg shrink-0
                      ${isUploaded ? 'bg-secondary-400/20 text-secondary-400' : 'bg-glass-background text-text-secondary'}
                    `}>
                      {isUploaded ? <Check className="w-6 h-6" /> : docType.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-text-primary">
                        {docType.label}
                        {docType.required && <span className="text-red-500 ml-1">*</span>}
                      </h4>
                      <p className="text-xs text-text-secondary">{docType.description}</p>
                      <p className="text-xs text-text-secondary mt-1">
                        Max {docType.maxSize}MB • {docType.accept.replace(/,/g, ', ')}
                      </p>
                    </div>
                  </div>

                  {isUploaded ? (
                    <button
                      onClick={() => removeFile(docType.id)}
                      className="text-red-400 hover:text-red-300 transition-colors p-1"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => fileInputs[docType.id].current.click()}
                      disabled={uploading}
                      className={`
                        px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                        ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-glass-background'}
                        text-primary-400 border border-primary-400/20
                      `}
                    >
                      {uploading ? 'Uploading...' : 'Upload'}
                    </button>
                  )}
                </div>

                {isUploaded && (
                  <div className="mt-3 flex items-center gap-3 text-sm text-text-secondary">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-secondary-400" />
                      <span>Uploaded successfully</span>
                    </div>
                    <button
                      onClick={() => window.open(fileUrl, '_blank')}
                      className="text-primary-400 hover:text-primary-300 transition-colors"
                    >
                      View file
                    </button>
                  </div>
                )}

                {progress > 0 && progress < 100 && (
                  <div className="mt-3">
                    <div className="w-full bg-glass-background rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-text-secondary mt-1">{progress}% uploaded</p>
                  </div>
                )}

                {/* Drop zone for drag and drop */}
                {!isUploaded && (
                  <div
                    className="mt-3 border-2 border-dashed border-glass-border rounded-lg p-4 text-center"
                    onDrop={(e) => handleDrop(e, docType.id)}
                    onDragOver={handleDragOver}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-8 h-8 text-text-secondary" />
                      <p className="text-sm text-text-secondary">
                        Drag and drop your file here, or click to upload
                      </p>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputs[docType.id]}
                  type="file"
                  accept={docType.accept}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      handleFileUpload(docType.id, file);
                    }
                  }}
                  className="hidden"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass rounded-lg p-4 border border-glass-border bg-accent-400/5">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-accent-300 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-text-secondary">
              <strong>Note:</strong> All uploaded documents will be securely stored and 
              only used for your eTA application. Files are encrypted during upload.
            </p>
            <p className="text-xs text-text-secondary mt-1">
              Required formats: JPG, PNG, PDF • Max size: 5MB per file
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Step5_Documents;