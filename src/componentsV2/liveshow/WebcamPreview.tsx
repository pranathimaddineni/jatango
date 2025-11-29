import { useEffect, useRef, useState } from 'react';

const WebcamPreview = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Check if we're in the browser
    if (typeof window !== 'undefined') {
      setDimensions({
        width: window.screen.width,
        height: window.screen.height,
      });
    }

    // Function to request access to the user's webcam
    const startWebcam = async () => {
      try {
        if (!videoRef.current) return;

        // Request webcam access
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
          },
          audio: true,
        });

        // Set the video source to the webcam stream
        videoRef.current.srcObject = stream;

        // Play the video
        videoRef.current.play();
      } catch (error) {
        console.error('Error accessing webcam:', error);
      }
    };

    startWebcam();

    // Cleanup function to stop the webcam stream when the component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div style={{ position: "fixed", top: "0", left: "0", width: "100%" }}>
      <video
        ref={videoRef}
        playsInline
        muted
        autoPlay
        style={{
          width: '100%',
          height: dimensions.height,
        }}
      />
    </div>
  );
};

export default WebcamPreview;
