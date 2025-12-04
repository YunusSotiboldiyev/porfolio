import React from "react";

export default function Preloader({ load }) {
  if (!load) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { transform: scale(1); filter: blur(20px); }
            50% { transform: scale(1.15); filter: blur(30px); }
          }

          @keyframes shine {
            0% { stop-color: #6ae2ff; }
            50% { stop-color: #7b5bff; }
            100% { stop-color: #6ae2ff; }
          }
        `}
      </style>

      <svg width="200" height="200" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="glowGradient">
            <stop offset="0%" stopColor="#6ae2ff">
              <animate attributeName="stop-color" values="#6ae2ff; #7b5bff; #6ae2ff" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#000" />
          </radialGradient>

          <filter id="glowBlur">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* Outer Ring */}
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke="url(#glowGradient)"
          strokeWidth="12"
          strokeDasharray="60 40"
          strokeLinecap="round"
          fill="none"
          style={{
            animation: "spin 1.8s linear infinite",
            filter: "blur(0.3px)",
          }}
        />

        {/* Glowing center orb */}
        <circle
          cx="100"
          cy="100"
          r="30"
          fill="url(#glowGradient)"
          filter="url(#glowBlur)"
          style={{
            animation: "pulse 2.6s ease-in-out infinite",
          }}
        />

        {/* Clean solid orb (crispy center) */}
        <circle cx="100" cy="100" r="20" fill="#ffffff20" />
      </svg>
    </div>
  );
}
