import { useState, useEffect, useRef } from "react";

const CustomCursor = () => {
  const [cursorColor, setCursorColor] = useState("#ffffff");
  const [isVisible, setIsVisible] = useState(false);
  const [dotPosition, setDotPosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
  const dotRef = useRef({ x: -100, y: -100 });
  const ringRef = useRef({ x: -100, y: -100 });
  const requestRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia?.("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMouseMove = (event) => {
      dotRef.current = { x: event.clientX, y: event.clientY };
      setDotPosition(dotRef.current);
      setIsVisible(true);
    };

    const handleMouseOver = (event) => {
      const target = event.target?.closest?.(".change-cursor");
      if (target) {
        const newColor = target.getAttribute("data-cursor-color");
        if (newColor) setCursorColor(newColor);
      }
    };

    const handleMouseOut = (event) => {
      const target = event.target?.closest?.(".change-cursor");
      if (target && !target.contains(event.relatedTarget)) {
        setCursorColor("#ffffff");
      }
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);

    const animateRing = () => {
      const easingFactor = 0.2;
      ringRef.current.x += (dotRef.current.x - ringRef.current.x) * easingFactor;
      ringRef.current.y += (dotRef.current.y - ringRef.current.y) * easingFactor;
      setRingPosition({ x: ringRef.current.x, y: ringRef.current.y });
      requestRef.current = requestAnimationFrame(animateRing);
    };

    requestRef.current = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (!isVisible) return null;

  // Use difference blend only for white; non-white explicit colors use normal blending so black never disappears.
  const useDifference = cursorColor.toLowerCase() === "#ffffff" || cursorColor.toLowerCase() === "white";
  const blendMode = useDifference ? "difference" : "normal";

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          left: `${dotPosition.x}px`,
          top: `${dotPosition.y}px`,
          backgroundColor: cursorColor,
          mixBlendMode: blendMode,
        }}
      />
      <div
        className="cursor-ring"
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          borderColor: cursorColor,
          mixBlendMode: blendMode,
        }}
      />
    </>
  );
};

export default CustomCursor;
