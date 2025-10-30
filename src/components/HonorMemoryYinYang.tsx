"use client";

import React from "react";

interface HonorMemoryYinYangProps {
  size?: number | string;
  colorA?: string; // نیمه A (مثلاً dark moss green)
  colorB?: string; // نیمه B (مثلاً earth yellow)
  dotA?: string; // رنگ نقطه در نیمه‌ی B (کنتراست)
  dotB?: string; // رنگ نقطه در نیمه‌ی A (کنتراست)
  honorText?: string;
  memoryText?: string;
  textA?: string; // رنگ متن در نیمه A
  textB?: string; // رنگ متن در نیمه B
  className?: string;
  fontFamily?: string;
  animated?: boolean; // Enable subtle rotation animation
  // Backward compatibility props
  leftFill?: string;
  rightFill?: string;
  leftText?: string;
  rightText?: string;
}

export default function HonorMemoryYinYang({
  size = 320,
  colorA,
  colorB,
  dotA,
  dotB,
  honorText = "IN HONOR OF",
  memoryText = "IN MEMORY OF",
  textA,
  textB,
  className = "",
  fontFamily = "Playfair Display, serif",
  animated = false,
  // Backward compatibility
  leftFill,
  rightFill,
  leftText,
  rightText,
}: HonorMemoryYinYangProps) {
  // Support both new and old prop names
  const finalColorA = colorA ?? leftFill ?? "#606c38"; // dark moss green
  const finalColorB = colorB ?? rightFill ?? "#dda15e"; // earth yellow
  const finalDotA = dotA ?? finalColorB; // نقطه بالایی (در نیمه‌ی سبز) باید رنگ نیمه‌ی مقابل باشد
  const finalDotB = dotB ?? finalColorA; // نقطه پایینی (در نیمه‌ی زرد) رنگ نیمه‌ی مقابل
  const finalTextA = textA ?? leftText ?? "#fefae0"; // cornsilk
  const finalTextB = textB ?? rightText ?? "#283618"; // pakistan green

  const sz = typeof size === "number" ? `${size}px` : size;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: sz, height: sz }}
      role="img"
      aria-label={`${honorText} • ${memoryText}`}
    >
      <svg
        viewBox="0 0 100 100"
        width={sz}
        height={sz}
        className={`drop-shadow-lg ${animated ? "yin-yang-rotate" : ""}`}
        style={{ display: "block" }}
      >
        <defs>
          {/* ماسک دایره‌ای تا هرچه می‌کشیم داخل یک دایره‌ی کامل بریده شود */}
          <mask id="yinYangMask">
            <rect width="100" height="100" fill="black" />
            <circle cx="50" cy="50" r="50" fill="white" />
          </mask>

          {/* Gradient for depth effect */}
          <radialGradient id="yinYangGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>

          {/* Shadow filter */}
          <filter id="yinYangShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="0.5" />
            <feOffset dx="0.5" dy="0.5" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g mask="url(#yinYangMask)">
          {/* Background circle with subtle shadow */}
          <circle
            cx="50"
            cy="50"
            r="50"
            fill={finalColorB}
            filter="url(#yinYangShadow)"
          />

          {/* نیمه A با مسیر استاندارد یین‌-یانگ (S-curve دقیق با آرک‌ها) */}
          {/* توضیح: 
              - از بالا شروع می‌کند، نیم‌دایره‌ی بزرگ را تا پایین می‌رود،
              - سپس یک دایره‌ی کوچک (R=25) را دور می‌زند و دوباره تا بالا برمی‌گردد.
              این مسیر امتحان‌شده‌ست و اعوجاج ایجاد نمی‌کند. */}
          <path
            d="
              M 50 0
              A 50 50 0 1 0 50 100
              A 25 25 0 1 1 50 50
              A 25 25 0 1 0 50 0
              Z
            "
            fill={finalColorA}
            className="transition-all duration-300"
          />

          {/* Highlight overlay for depth */}
          <circle
            cx="50"
            cy="50"
            r="50"
            fill="url(#yinYangGradient)"
            pointerEvents="none"
          />
        </g>

        {/* بلاک‌های متن؛ با positioning بهتر */}
        {/* Text in left half (HONOR) */}
        <foreignObject
          x="14"
          y="0"
          width="46"
          height="54"
          className="pointer-events-none"
        >
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: finalTextA,
              fontFamily,
              fontWeight: 700,
              lineHeight: 1.2,
              textAlign: "center",
              padding: "8px 4px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "clamp(7px, 9px, 11px)",
              textShadow: "0 1px 2px rgba(0,0,0,0.1)",
            }}
            className="transition-opacity duration-300"
          >
            {honorText}
          </div>
        </foreignObject>

        {/* Text in right half (MEMORY) */}
        <foreignObject
          x="44"
          y="40"
          width="46"
          height="54"
          className="pointer-events-none"
        >
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: finalTextB,
              fontFamily,
              fontWeight: 700,
              lineHeight: 1.2,
              textAlign: "center",
              padding: "8px 4px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "clamp(7px, 9px, 11px)",
              textShadow: "0 1px 2px rgba(255,255,255,0.3)",
            }}
            className="transition-opacity duration-300"
          >
            {memoryText}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}
