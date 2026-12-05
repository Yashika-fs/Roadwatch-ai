"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, Image as ImageIcon, CheckCircle2, RefreshCw, Trash2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SAMPLE_PRESETS } from "@/lib/mockData";
import { SampleImagePreset } from "@/types";

interface ImageDropzoneProps {
  onStartAssessment: (imageDataUrl: string, preset?: SampleImagePreset) => void;
  isProcessing: boolean;
  scanProgressText?: string;
}

export function ImageDropzone({
  onStartAssessment,
  isProcessing,
  scanProgressText,
}: ImageDropzoneProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<SampleImagePreset | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
          setSelectedPreset(null);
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
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
          setSelectedPreset(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: SampleImagePreset) => {
    setSelectedPreset(preset);
    setSelectedImage(preset.imageUrl);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setSelectedPreset(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      {/* Upload Box / Image Preview */}
      <div className="bg-white rounded-card border border-infra-border p-6 shadow-enterprise">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {!selectedImage ? (
          /* Dropzone Empty State */
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={triggerUpload}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
              isDragOver
                ? "border-brand-accent bg-blue-50/50"
                : "border-slate-300 hover:border-brand-secondary hover:bg-slate-50/80"
            }`}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-light flex items-center justify-center text-brand-primary">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-infra-slate mb-1">
              Upload Road Pavement Image
            </h3>
            <p className="text-sm text-infra-muted mb-4 max-w-md mx-auto">
              Drag and drop high-resolution road photos, or click to browse from your device.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-brand-primary text-white text-sm font-semibold shadow-sm">
              <ImageIcon className="w-4 h-4" />
              Browse Files
            </div>
            <p className="text-xs text-infra-subtle mt-3">
              Supported formats: JPG, PNG, WEBP (Max 25MB)
            </p>
          </div>
        ) : (
          /* Selected Image Preview State */
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] bg-slate-900 border border-infra-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt="Selected road"
                className="w-full h-full object-cover"
              />

              {/* Scanning Active Overlay */}
              {isProcessing && (
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center text-white z-30">
                  <div className="relative w-full h-full">
                    {/* Animated Scanning Laser Line */}
                    <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-scanline" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-14 h-14 rounded-full border-3 border-cyan-400/30 border-t-cyan-400 animate-spin mb-4" />
                      <h4 className="text-lg font-bold text-white mb-1">
                        AI Neural Inference in Progress
                      </h4>
                      <p className="text-sm text-cyan-200 font-mono">
                        {scanProgressText || "Detecting potholes, cracks, and surface wear..."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={triggerUpload}
                  disabled={isProcessing}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Replace Image
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveImage}
                  disabled={isProcessing}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </Button>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={() => onStartAssessment(selectedImage, selectedPreset || undefined)}
                disabled={isProcessing}
                className="w-full sm:w-auto"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Analyzing Road...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Start Road Assessment
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Preset Selector for Zero-Friction Instant Testing */}
      <div className="bg-white rounded-card border border-infra-border p-6 shadow-enterprise">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-sm font-bold text-infra-slate">
              Or Try Standard Road Condition Samples
            </h4>
            <p className="text-xs text-infra-muted">
              Select a pre-configured road defect image to test the AI assessment workflow immediately.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded-full text-slate-700">
            4 Sample Presets
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SAMPLE_PRESETS.map((preset) => {
            const isSelected = selectedPreset?.id === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`group relative rounded-xl border p-2 cursor-pointer transition-all duration-150 ${
                  isSelected
                    ? "border-brand-accent ring-2 ring-brand-accent/20 bg-blue-50/40"
                    : "border-infra-border hover:border-slate-400 bg-white"
                }`}
              >
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 mb-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preset.imageUrl}
                    alt={preset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-brand-accent text-white p-1 rounded-full shadow-md">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <h5 className="text-xs font-bold text-infra-slate group-hover:text-brand-primary line-clamp-1">
                  {preset.title}
                </h5>
                <p className="text-[11px] text-infra-muted line-clamp-2 mt-0.5">
                  {preset.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Requirements Card (As specified in prompt) */}
      <div className="bg-slate-50 rounded-card border border-infra-border p-6">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-brand-primary" />
          <h4 className="text-sm font-bold text-infra-slate">
            Image Quality Requirements for Accurate Assessment
          </h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { title: "Good Lighting", desc: "Daylight without heavy shadows" },
            { title: "Clear Focus", desc: "Sharp pavement surface texture" },
            { title: "Full Road Section", desc: "Captures full driving lane width" },
            { title: "Avoid Blur", desc: "No vehicle motion or lens distortion" },
            { title: "No Obstructions", desc: "Clear of parked vehicles or leaves" },
          ].map((req, idx) => (
            <div
              key={idx}
              className="bg-white p-3 rounded-xl border border-infra-border flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="text-xs font-bold text-infra-slate">{req.title}</span>
              </div>
              <span className="text-[11px] text-infra-muted">{req.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
