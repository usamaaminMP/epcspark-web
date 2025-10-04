import React from 'react';
import { features } from "../features";

export default function AuroraBlob({ className = "" }) {
  if (!features.aiwaveMotion) {
    return null;
  }

  return (
    <div 
      aria-hidden 
      className={`aurora animate-blob ${className}`} 
    />
  );
} 