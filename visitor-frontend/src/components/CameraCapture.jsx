import React, { useRef, useState, useEffect } from 'react';
import './CameraCapture.css';

const CameraCapture = ({ onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [preview, setPreview] = useState(null);
  const [stream, setStream] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false,
      });
      setStream(mediaStream);
      setIsCameraOn(true);
    } catch (err) {
      alert('Camera access nahi mila: ' + err.message);
    }
  };

  useEffect(() => {
    if (isCameraOn && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [isCameraOn, stream]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
    setIsCameraOn(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        const file = new File([blob], `photo_${Date.now()}.jpg`, { type: 'image/jpeg' });
        setPreview(URL.createObjectURL(file));
        onCapture(file);
        stopCamera();
      },
      'image/jpeg',
      0.9
    );
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onCapture(file);
    }
  };

  const reset = () => {
    setPreview(null);
    onCapture(null);
    stopCamera();
  };

  return (
    <div className="camera-box">
      <label className="camera-label">Capture Image</label>

      {!preview && !isCameraOn && (
        <div className="camera-buttons">
          <button type="button" className="btn-camera" onClick={startCamera}>
            📷 Open Camera
          </button>
          <label className="btn-upload">
            🖼️ Upload Image
            <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
          </label>
        </div>
      )}

      {isCameraOn && (
        <div className="camera-live">
          <video ref={videoRef} autoPlay playsInline className="video-preview" />
          <div className="camera-buttons">
            <button type="button" className="btn-capture" onClick={capturePhoto}>
              📸 Click Photo
            </button>
            <button type="button" className="btn-cancel" onClick={stopCamera}>
              ❌ Cancel
            </button>
          </div>
        </div>
      )}

      {preview && (
        <div className="camera-preview">
          <img src={preview} alt="preview" />
          <button type="button" className="btn-cancel" onClick={reset}>
            🔄 Retake
          </button>
        </div>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default CameraCapture;