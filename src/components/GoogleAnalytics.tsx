import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { onConsentChange, canTrack } from "@/lib/consent";
import { captureAttribution, clearAttribution } from "@/lib/attribution";
import { initialiseTracking, trackPage } from "@/lib/tracking";

const GoogleAnalytics = () => {
  const location = useLocation();
  useEffect(() => {
    void trackPage(location.pathname + location.search);
  }, [location.pathname, location.search]);
  useEffect(() => onConsentChange(() => {
    // Permission changes initialise tags, but never replay earlier page views or outcomes.
    void initialiseTracking();
    void canTrack("advertising").then((allowed) => {
      if (!allowed) clearAttribution(); else void captureAttribution();
    });
  }), []);
  return null;
};
export default GoogleAnalytics;
