
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Upload,
  ScanEye,
  LoaderCircle,
  RotateCcw,
  AlertCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const HISTORY_KEY = "vision_ai_history";

export default function Detection() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const captureRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);

  const [mode, setMode] = useState("upload");
  const [stream, setStream] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [preview, setPreview] = useState(null);
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [apiError, setApiError] = useState("");
  const [imageSize, setImageSize] = useState(null);

  // Save a completed detection session to browser history.
  function saveHistoryRecord(results, fileName, source) {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      const existingRecords = saved ? JSON.parse(saved) : [];

      const records = Array.isArray(existingRecords)
        ? existingRecords
        : [];

      const newRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        createdAt: new Date().toISOString(),
        source,
        fileName,
        totalObjects: results.length,
        objects: results.map((item) => item.name),
        detections: results,
      };

      localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify([newRecord, ...records])
      );
    } catch (error) {
      console.error("Unable to save detection history:", error);
      setApiError("Detection completed, but history could not be saved.");
    }
  }

  // Draw the boxes returned by YOLO.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSize) return;

    canvas.width = imageSize.width;
    canvas.height = imageSize.height;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    detections.forEach((item) => {
      const [x1, y1, x2, y2] = item.box;

      const width = x2 - x1;
      const height = y2 - y1;

      ctx.strokeStyle = "#E0640A";
      ctx.lineWidth = Math.max(2, imageSize.width / 400);
      ctx.strokeRect(x1, y1, width, height);

      const fontSize = Math.max(14, imageSize.width / 55);
      ctx.font = `600 ${fontSize}px Arial`;

      const textWidth = ctx.measureText(item.name).width;
      const labelHeight = fontSize + 10;

      ctx.fillStyle = "#E0640A";
      ctx.fillRect(
        x1,
        Math.max(0, y1 - labelHeight),
        textWidth + 16,
        labelHeight
      );

      ctx.fillStyle = "#ffffff";
      ctx.fillText(
        item.name,
        x1 + 8,
        Math.max(fontSize, y1 - 7)
      );
    });
  }, [detections, imageSize]);

  // Send one image/frame to FastAPI.
  async function sendForDetection(file) {
    if (!API_URL) {
      throw new Error("Backend URL is missing. Check Vercel environment variables.");
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/detect`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.detail || "Detection request failed.");
    }

    return response.json();
  }

  // Start live camera.
  async function startCamera() {
    try {
      setCameraError("");
      setApiError("");
      setDetections([]);
      setPreview(null);
      setImageSize(null);

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera access is not supported in this browser.");
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = mediaStream;
      setStream(mediaStream);
      setMode("camera");
      setCameraOn(true);
    } catch (error) {
      setCameraError(
        error.message || "Unable to access your camera."
      );
    }
  }

  // Attach camera stream to video element.
  useEffect(() => {
    if (!stream || !videoRef.current) return;

    videoRef.current.srcObject = stream;
    videoRef.current.play().catch(() => {});
  }, [stream, mode]);

  // Process fresh, resized camera frames sequentially.
  useEffect(() => {
    if (!cameraOn || !stream) return;

    let stopped = false;
    let timeoutId;

    async function processFrame() {
      if (stopped) return;

      const video = videoRef.current;
      const captureCanvas = captureRef.current;

      if (
        !video ||
        !captureCanvas ||
        video.readyState < 2 ||
        !video.videoWidth
      ) {
        timeoutId = setTimeout(processFrame, 300);
        return;
      }

      try {
        // Limit the longest image dimension to 640 pixels.
        const scale = Math.min(
          1,
          640 / Math.max(video.videoWidth, video.videoHeight)
        );

        const width = Math.round(video.videoWidth * scale);
        const height = Math.round(video.videoHeight * scale);

        captureCanvas.width = width;
        captureCanvas.height = height;

        const ctx = captureCanvas.getContext("2d");

        ctx.drawImage(
          video,
          0,
          0,
          width,
          height
        );

        // Compress the frame before sending it to the backend.
        const blob = await new Promise((resolve) =>
          captureCanvas.toBlob(
            resolve,
            "image/jpeg",
            0.65
          )
        );

        if (!blob || stopped) return;

        const file = new File([blob], "camera-frame.jpg", {
          type: "image/jpeg",
        });

        // Wait for this detection before sending another frame.
        const result = await sendForDetection(file);

        if (stopped) return;

        setImageSize({ width, height });
        setDetections(result.detections || []);
        setApiError("");
      } catch (error) {
        if (!stopped) {
          setApiError(error.message);
        }
      } finally {
        // Capture a new frame after the previous request finishes.
        if (!stopped) {
          timeoutId = setTimeout(processFrame, 300);
        }
      }
    }

    processFrame();

    return () => {
      stopped = true;
      clearTimeout(timeoutId);
    };
  }, [cameraOn, stream]);

  // Stop camera and release camera hardware.
  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    setStream(null);
    setCameraOn(false);
    setDetections([]);
    setImageSize(null);
    setMode("upload");
  }

  // Save the current camera session before stopping it.
  function handleStopCamera() {
    saveHistoryRecord(
      detections,
      "Live Camera Session",
      "camera"
    );

    stopCamera();
  }

  // Upload and analyze an image.
  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setApiError("Please select a valid image.");
      return;
    }

    stopCamera();
    setMode("upload");
    setApiError("");
    setCameraError("");
    setDetections([]);
    setImageSize(null);
    setPreview(URL.createObjectURL(file));
    setLoading(true);

    try {
      const result = await sendForDetection(file);
      const detectedResults = result.detections || [];

      setDetections(detectedResults);

      saveHistoryRecord(
        detectedResults,
        file.name,
        "upload"
      );
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  }

  // Reset the detection workspace.
  function resetDetection() {
    stopCamera();
    setPreview(null);
    setDetections([]);
    setApiError("");
    setCameraError("");
    setImageSize(null);
  }

  // Release camera if the component is removed.
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const displayImage = mode === "upload" && preview;

  return (
    <section className="mx-auto w-full max-w-[1500px] px-4 pb-20 pt-28 text-white md:pl-28 md:pr-12 md:pt-36">
      {/* Heading */}
      <div className="mb-8">
        <p className="mb-3 text-[10px] tracking-[0.3em] text-[#E0640A]">
          VISION.AI / COMPUTER VISION
        </p>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Detection <span className="text-[#E0640A]">Studio.</span>
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#A6A19C]">
          Detect objects through your live camera or upload an image
          for AI-powered analysis.
        </p>
      </div>

      {/* Main workspace */}
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <div className="hero-glass rounded-[26px] p-4 sm:p-6">
          <div className="hero-glass-content">
            {/* Controls */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#E0640A] shadow-[0_0_12px_#E0640A]" />
                <span className="text-xs tracking-wider text-[#E6A078]">
                  {cameraOn ? "LIVE CAMERA" : "IMAGE DETECTION"}
                </span>
              </div>

              <button
                onClick={resetDetection}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-[#BDBDBA] transition hover:border-[#E0640A]/40 hover:text-white"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            {/* Camera / image display */}
            <div
              className="relative flex min-h-[220px] w-full min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080706]"
              style={{
                aspectRatio: imageSize
                  ? `${imageSize.width}/${imageSize.height}`
                  : "16/9",
              }}
            >
              {cameraOn && (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    onLoadedMetadata={(event) =>
                      setImageSize({
                        width: event.currentTarget.videoWidth,
                        height: event.currentTarget.videoHeight,
                      })
                    }
                    className="absolute inset-0 h-full w-full object-fill"
                  />

                  <canvas
                    ref={canvasRef}
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  />
                </>
              )}

              {displayImage && (
                <>
                  <img
                    src={preview}
                    alt="Uploaded image for object detection"
                    onLoad={(event) =>
                      setImageSize({
                        width: event.currentTarget.naturalWidth,
                        height: event.currentTarget.naturalHeight,
                      })
                    }
                    className="absolute inset-0 h-full w-full object-fill"
                  />

                  <canvas
                    ref={canvasRef}
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  />
                </>
              )}

              {!cameraOn && !preview && (
                <div className="flex flex-col items-center px-5 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E0640A]/25 bg-[#E0640A]/10 text-[#E0640A]">
                    <ScanEye size={30} />
                  </div>

                  <h3 className="text-lg font-medium">
                    Ready to detect
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-6 text-[#8E8984]">
                    Start your camera or upload an image to begin
                    object detection.
                  </p>
                </div>
              )}

              {loading && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/65 backdrop-blur-sm">
                  <LoaderCircle
                    size={32}
                    className="animate-spin text-[#E0640A]"
                  />
                  <span className="text-xs tracking-widest text-white">
                    ANALYZING IMAGE
                  </span>
                </div>
              )}
            </div>

            <canvas ref={captureRef} className="hidden" />

            {/* Error messages */}
            {(cameraError || apiError) && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-3 text-xs text-red-300">
                <AlertCircle size={16} className="shrink-0" />
                {cameraError || apiError}
              </div>
            )}

            {/* Main actions */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {!cameraOn ? (
                <button
                  onClick={startCamera}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F18A32] to-[#E0640A] px-5 py-3.5 text-sm font-semibold text-[#170D08] shadow-[0_8px_30px_rgba(224,100,10,0.2)] transition hover:-translate-y-0.5 disabled:opacity-50"
                >
                  <Camera size={18} />
                  Start Live Camera
                </button>
              ) : (
                <button
                  onClick={handleStopCamera}
                  className="flex items-center justify-center gap-2 rounded-full bg-red-500/15 px-5 py-3.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/25"
                >
                  <CameraOff size={18} />
                  Stop Camera
                </button>
              )}

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm font-medium text-white transition hover:border-[#E0640A]/50 hover:bg-[#E0640A]/10 disabled:opacity-50"
              >
                <Upload size={18} />
                Upload Image
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Detection results */}
        <div className="hero-glass rounded-[26px] p-5 sm:p-6">
          <div className="hero-glass-content">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Detected Objects</h2>
              <ScanEye size={18} className="text-[#E0640A]" />
            </div>

            <div className="mt-5 rounded-2xl border border-[#E0640A]/20 bg-[#E0640A]/[0.06] p-4">
              <p className="text-[10px] tracking-widest text-[#A6A19C]">
                TOTAL OBJECTS
              </p>
              <p className="mt-2 text-4xl font-semibold">
                {detections.length}
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {detections.length > 0 ? (
                detections.map((item, index) => (
                  <div
                    key={`${item.name}-${index}`}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E0640A]/10 text-[#E0640A]">
                      <ScanEye size={16} />
                    </span>

                    <span className="text-sm font-medium capitalize">
                      {item.name}
                    </span>
                  </div>
                ))
              ) : (
                <p className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-center text-xs leading-6 text-[#8E8984]">
                  {cameraOn
                    ? "Waiting for detected objects..."
                    : "Detected object names will appear here."}
                </p>
              )}
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-[10px] leading-5 text-[#77716C]">
              Powered by YOLO26n · FastAPI backend
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
