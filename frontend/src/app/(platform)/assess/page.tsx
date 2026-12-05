"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Trash2,
  Check,
  FileCheck,
  ArrowRight,
  Sun,
  Camera,
  Maximize2,
  EyeOff,
  Slash,
  Sparkles,
  Info,
  HardDrive,
  ImageIcon,
} from "lucide-react";
import { useAssessment } from "@/context/AssessmentContext";
import { AssessmentStepper } from "@/components/assessment/AssessmentStepper";
import { simulateRoadAssessment } from "@/lib/damageDetector";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function RoadAssessmentPage() {
  const router = useRouter();
  const { setCurrentAssessment } = useAssessment();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial preview image matching mockup
  const [selectedImage, setSelectedImage] = useState<string>("/images/hero-road.jpg");
  const [fileName, setFileName] = useState("road_image_sample.jpg");
  const [fileSize, setFileSize] = useState("2.4 MB");
  const [fileResolution, setFileResolution] = useState("1920 x 1080");
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanStepText, setScanStepText] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const imgUrl = event.target.result as string;
          setSelectedImage(imgUrl);
          const img = new Image();
          img.onload = () => {
            setFileResolution(`${img.width} x ${img.height}`);
          };
          img.src = imgUrl;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage("");
    setFileName("No image selected");
    setFileSize("0 KB");
    setFileResolution("0 x 0");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartAssessment = async () => {
    if (!selectedImage) {
      alert("Please upload or select a road image to begin assessment.");
      return;
    }

    setIsProcessing(true);
    setScanStepText("Processing image tensor & feature extraction...");

    setTimeout(() => {
      setScanStepText("YOLOv8 defect localization & bounding box estimation...");
    }, 700);

    setTimeout(() => {
      setScanStepText("Calculating Road Health Index (0-100) & severity...");
    }, 1400);

    // Mock realistic assessment matching mockup values
    setTimeout(() => {
      const assessment = {
        id: "asm-0537",
        image: selectedImage,
        createdAt: new Date().toISOString(),
        healthScore: 42,
        healthCategory: "Poor" as const,
        severity: "High" as const,
        confidence: 94,
        damageCount: 6,
        damages: [
          {
            id: "box-pothole",
            type: "Pothole" as const,
            x: 22,
            y: 38,
            width: 25,
            height: 24,
            confidence: 93,
            severity: "High" as const,
            notes: "Deep asphalt cavitation in driving lane path.",
          },
          {
            id: "box-crack",
            type: "Crack" as const,
            x: 58,
            y: 34,
            width: 28,
            height: 22,
            confidence: 88,
            severity: "High" as const,
            notes: "Extensive block cracking radiating from pavement joint.",
          },
          {
            id: "box-wear",
            type: "Surface Wear" as const,
            x: 18,
            y: 58,
            width: 24,
            height: 18,
            confidence: 78,
            severity: "Medium" as const,
            notes: "Surface wear and aggregate stripping.",
          },
          {
            id: "box-edge",
            type: "Edge Damage" as const,
            x: 48,
            y: 60,
            width: 26,
            height: 20,
            confidence: 85,
            severity: "High" as const,
            notes: "Shoulder edge breakdown.",
          },
          {
            id: "box-patch",
            type: "Patch Repair" as const,
            x: 62,
            y: 62,
            width: 20,
            height: 18,
            confidence: 90,
            severity: "Medium" as const,
            notes: "Degraded previous cold patch repair.",
          },
        ],
        roadName: "MG Road",
        location: "Sector 15",
        description: "Multiple severe potholes and transverse cracking on primary arterial corridor.",
        isSaved: false,
      };

      setCurrentAssessment(assessment);
      setIsProcessing(false);
      router.push(`/assessment/${assessment.id}`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Stepper */}
      <div className="space-y-1">
        <AssessmentStepper currentStep={1} />
        <p className="text-xs text-infra-muted mt-2 font-medium">
          Upload a clear image of the road surface for accurate assessment.
        </p>
      </div>

      {/* Main Upload Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Left Column: Drag & Drop Card (7 cols) */}
        <motion.div variants={fadeInUpVariants} className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Dashed Drag & Drop Box */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-150 ${
                isDragOver
                  ? "border-[#2563EB] bg-blue-50/50"
                  : "border-blue-200 hover:border-blue-400 bg-slate-50/50"
              }`}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <UploadCloud className="w-8 h-8" />
              </div>

              <h3 className="text-base sm:text-lg font-bold text-infra-slate mb-1">
                Drag & drop your road image here
              </h3>
              <p className="text-xs text-infra-muted mb-4">or</p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition active:scale-[0.98]"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Browse Files</span>
              </button>

              <p className="text-[11px] text-infra-muted mt-4">
                Supported formats: JPG, PNG, JPEG
                <br />
                Maximum file size: 10MB
              </p>
            </div>

            {/* Text Divider */}
            <div className="text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                OR
              </span>
              <span className="text-xs text-infra-muted block mt-0.5">
                {selectedImage ? "Image selected ready for scan" : "No image selected"}
              </span>
            </div>

            {/* Blue Info Alert Banner */}
            <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-100 flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold font-serif">
                i
              </div>
              <div className="text-xs">
                <span className="font-bold text-blue-900 block">For best results</span>
                <span className="text-blue-800/80 leading-relaxed">
                  Upload clear images taken in good lighting. Avoid blur, reflections, or extreme angles.
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Image Preview & Checklist Card (5 cols) */}
        <motion.div variants={fadeInUpVariants} className="lg:col-span-5">
          <div className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-infra-slate">
                Image Preview
              </h3>
              <button
                onClick={handleRemoveImage}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                title="Remove image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Image Preview Window */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-infra-border">
              {selectedImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedImage}
                  alt="Road preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                  <span className="text-xs">No image selected</span>
                </div>
              )}

              {/* Scanning Laser Overlay */}
              {isProcessing && (
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center text-white z-30 p-4 text-center">
                  <div className="w-10 h-10 rounded-full border-2 border-sky-400 border-t-transparent animate-spin mb-3" />
                  <p className="text-sm font-bold text-white mb-1">
                    AI Detection in Progress
                  </p>
                  <p className="text-xs text-sky-200 font-mono">
                    {scanStepText}
                  </p>
                </div>
              )}
            </div>

            {/* Image Metadata Bar */}
            <div className="flex items-center justify-between text-[11px] text-infra-muted px-1">
              <span className="font-semibold text-infra-slate truncate max-w-[140px]">
                {fileName}
              </span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 font-mono">
                  <HardDrive className="w-3 h-3" />
                  {fileSize}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Maximize2 className="w-3 h-3" />
                  {fileResolution}
                </span>
              </div>
            </div>

            {/* Assessment Will Include Card */}
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                <FileCheck className="w-4 h-4 text-blue-600" />
                <span>Assessment will include</span>
              </div>
              <ul className="space-y-1.5 text-xs text-blue-900/80">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>Road damage detection (potholes, cracks, patches, etc.)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>Severity level prediction</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>Road health score calculation (0–100)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>Detailed assessment report</span>
                </li>
              </ul>
            </div>

            {/* Start Assessment CTA */}
            <button
              onClick={handleStartAssessment}
              disabled={isProcessing || !selectedImage}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-sm shadow-md shadow-blue-600/30 transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Analyzing Image...</span>
                </>
              ) : (
                <>
                  <span>Start Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Image Requirements Row */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={fadeInUpVariants}
        className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4"
      >
        <h3 className="text-sm font-bold text-infra-slate">
          Image Requirements
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Requirement 1 */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-infra-slate">Good Lighting</h4>
              <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
                Capture in daylight for better accuracy.
              </p>
            </div>
          </div>

          {/* Requirement 2 */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-infra-slate">Clear Focus</h4>
              <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
                Ensure the road surface is in clear focus.
              </p>
            </div>
          </div>

          {/* Requirement 3 */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-infra-slate">Full Road Section</h4>
              <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
                Capture the entire road section if possible.
              </p>
            </div>
          </div>

          {/* Requirement 4 */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-infra-slate">Avoid Blur</h4>
              <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
                Avoid motion blur or shaky images.
              </p>
            </div>
          </div>

          {/* Requirement 5 */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
              <Slash className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-infra-slate">No Obstructions</h4>
              <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
                Remove vehicles or objects from the view.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
