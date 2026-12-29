'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Camera, CheckCircle, AlertTriangle, XCircle, Loader2, ShieldCheck, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GoogleGenAI, Type } from '@google/genai';

export default function QualityCheck() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [result, setResult] = useState<null | {
    score: number;
    status: 'safe' | 'warning' | 'unsafe' | 'invalid';
    expiry: string;
    details: string[];
  }>(null);

  const startCamera = async () => {
    setIsCameraOpen(true);
    setCapturedImage(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
      setIsCameraOpen(false);
    }
  };

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  }, []);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleAnalysis = async () => {
    if (!capturedImage) return;
    
    setIsAnalyzing(true);
    setResult(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY as string });
      
      const base64Data = capturedImage.split(',')[1];
      const mimeType = capturedImage.split(',')[0].split(':')[1].split(';')[0];

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: "Analyze this image of food. Determine if it is actually food. If it is food, assess its quality, safety for consumption, and estimate its remaining shelf life. Provide a quality score from 0 to 100. Status should be 'safe', 'warning', 'unsafe', or 'invalid' (if not food). Provide a list of detailed observations.",
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {
                type: Type.NUMBER,
                description: "Quality score from 0 to 100. 0 if invalid.",
              },
              status: {
                type: Type.STRING,
                description: "Must be one of: 'safe', 'warning', 'unsafe', 'invalid'.",
              },
              expiry: {
                type: Type.STRING,
                description: "Estimated remaining shelf life (e.g., '24 hours', '3 days'). 'N/A' if invalid.",
              },
              details: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: "List of detailed observations about the food's quality and safety.",
              },
            },
            required: ["score", "status", "expiry", "details"],
          },
        },
      });

      if (response.text) {
        const parsedResult = JSON.parse(response.text);
        setResult(parsedResult);
      } else {
        throw new Error("No response text");
      }
    } catch (error) {
      console.error("Error analyzing image:", error);
      setResult({
        score: 0,
        status: 'invalid',
        expiry: 'N/A',
        details: ['Failed to analyze image. Please try again.']
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI Food Quality Check</h1>
        <p className="text-gray-500 mt-1">Capture a live photo of the food to instantly detect quality, predict expiry, and assess safety.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Capture Image</h2>
          
          {isCameraOpen ? (
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <canvas ref={canvasRef} className="hidden" />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                <button 
                  onClick={stopCamera}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
                <button 
                  onClick={capturePhoto}
                  className="bg-white text-emerald-600 p-3 rounded-full shadow-lg hover:scale-105 transition-transform"
                >
                  <Camera className="h-6 w-6" />
                </button>
              </div>
            </div>
          ) : capturedImage ? (
            <div className="relative rounded-xl overflow-hidden aspect-video border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={capturedImage} alt="Captured food" className="w-full h-full object-cover" />
              <button 
                onClick={() => setCapturedImage(null)}
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div 
              onClick={startCamera}
              className="border-2 border-dashed border-emerald-300 bg-emerald-50/50 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:bg-emerald-50 transition-colors cursor-pointer group min-h-[300px]"
            >
              <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                <Camera className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-emerald-900 mb-1">Open Camera</h3>
              <p className="text-sm text-emerald-600/80 mb-6">Take a live photo of the food item</p>
            </div>
          )}
            
          <div className="flex gap-3 mt-6">
            {!isCameraOpen && !capturedImage && (
              <button 
                onClick={startCamera}
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center flex-1 justify-center shadow-sm"
              >
                <Camera className="h-4 w-4 mr-2" />
                Start Camera
              </button>
            )}
            <button 
              onClick={handleAnalysis}
              disabled={isAnalyzing || (!capturedImage && !isCameraOpen)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Quality'
              )}
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Analysis Results</h2>
          
          {!result && !isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <ShieldCheck className="h-16 w-16 mb-4 opacity-20" />
              <p>Capture a live photo to see AI analysis results.</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-emerald-600">
              <div className="relative">
                <div className="h-24 w-24 border-4 border-emerald-100 rounded-full"></div>
                <div className="h-24 w-24 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
                <ShieldCheck className="h-8 w-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="mt-4 font-medium animate-pulse">Running computer vision models...</p>
            </div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col"
            >
              <div className={cn(
                "p-6 rounded-xl mb-6 flex items-center justify-between",
                result.status === 'safe' ? "bg-emerald-50 border border-emerald-100" :
                result.status === 'warning' ? "bg-amber-50 border border-amber-100" :
                result.status === 'invalid' ? "bg-gray-100 border border-gray-200" :
                "bg-rose-50 border border-rose-100"
              )}>
                <div>
                  <h3 className={cn(
                    "text-2xl font-bold mb-1 flex items-center",
                    result.status === 'safe' ? "text-emerald-700" :
                    result.status === 'warning' ? "text-amber-700" :
                    result.status === 'invalid' ? "text-gray-700" :
                    "text-rose-700"
                  )}>
                    {result.status === 'safe' && <CheckCircle className="h-6 w-6 mr-2" />}
                    {result.status === 'warning' && <AlertTriangle className="h-6 w-6 mr-2" />}
                    {result.status === 'unsafe' && <XCircle className="h-6 w-6 mr-2" />}
                    {result.status === 'invalid' && <XCircle className="h-6 w-6 mr-2" />}
                    {result.status === 'invalid' ? 'Invalid Image' : `${result.score}% Quality Score`}
                  </h3>
                  <p className={cn(
                    "text-sm font-medium",
                    result.status === 'safe' ? "text-emerald-600" :
                    result.status === 'warning' ? "text-amber-600" :
                    result.status === 'invalid' ? "text-gray-600" :
                    "text-rose-600"
                  )}>
                    Status: {result.status.toUpperCase()}
                  </p>
                </div>
                {result.status !== 'invalid' && (
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Predicted Expiry</p>
                    <p className="text-xl font-bold text-gray-900">{result.expiry}</p>
                  </div>
                )}
              </div>

              <h4 className="font-semibold text-gray-900 mb-3">AI Detection Details</h4>
              <ul className="space-y-3 flex-1">
                {result.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    {result.status === 'invalid' ? (
                      <XCircle className="h-4 w-4 mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-emerald-500 flex-shrink-0" />
                    )}
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-gray-100 flex gap-3">
                <button 
                  disabled={result.status === 'invalid'}
                  className="flex-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Approve for Donation
                </button>
                <button className="flex-1 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Flag for Manual Review
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
