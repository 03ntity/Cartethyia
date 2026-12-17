import { useEffect, type CSSProperties, type ReactNode } from "react";
import { useCustomizationAssetUrl, useCustomizationSettings } from "../shared/customization";

export function Atmosphere(): ReactNode {
  const [settings] = useCustomizationSettings();
  const assetUrl = useCustomizationAssetUrl(settings.backgroundAsset);
  // There is no bundled backdrop: the layer renders only an asset the operator
  // uploaded (settings normalization keeps `backgroundEnabled` false without one).
  const backgroundUrl = settings.backgroundAsset ? assetUrl : null;

  useEffect(() => {
    const root = document.documentElement;
    if (settings.glassEnabled) {
      root.dataset.glassEnabled = "true";
      root.dataset.glassDepth = String(settings.glassDepth);
    } else {
      delete root.dataset.glassEnabled;
      delete root.dataset.glassDepth;
    }
  }, [settings.glassDepth, settings.glassEnabled]);

  if (!settings.backgroundEnabled || !backgroundUrl) return null;
  const style: CSSProperties = {
    opacity: settings.backgroundOpacity / 100,
    ["--custom-bg-blur" as string]: `${settings.backgroundBlur}px`,
  };
  if (settings.backgroundAsset?.kind === "video") {
    return (
      <video
        className="custom-background-layer"
        src={backgroundUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
        aria-hidden="true"
        style={style}
      />
    );
  }
  return (
    <img
      className="custom-background-layer"
      src={backgroundUrl}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={style}
    />
  );
}
