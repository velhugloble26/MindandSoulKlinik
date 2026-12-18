"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export default function ConversionEvent() {
  const eventPushed = useRef(false);

  useEffect(() => {
    if (eventPushed.current) return;
    eventPushed.current = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "enquiry_form_submit" });
  }, []);

  return null;
}
