import { Button, Label, ListBox, NumberField, Select } from "@heroui/react";
import { RefreshCw } from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { PREVIEW_PING, PREVIEW_READY, PREVIEW_RENDERED, PREVIEW_THEME } from "./runtime/src/theme-protocol";
import { getThemeVariables, type ThemeConfig, type ThemeMode } from "../theme/model";
import { DEVICE_PRESETS } from "./device-presets";

const defaultDevice = DEVICE_PRESETS[0];
const previewUrl = import.meta.env.BASE_URL + "native-runtime/index.html";
const dimensions = ["width", "height"] as const;

export default function NativeSimulator({ theme, mode }: { theme: ThemeConfig; mode: ThemeMode }) {
  const [device, setDevice] = useState<string>(defaultDevice.id);
  const [custom, setCustom] = useState<{ width: number; height: number }>();
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [available, setAvailable] = useState({ width: 0, height: 0 });
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const size = DEVICE_PRESETS.find(({ id }) => id === device) ?? custom ?? defaultDevice;
  const width = size.width + 16;
  const height = size.height + 16;
  const scale = Math.min(1, available.width / width, available.height / height);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setAvailable({ width: contentRect.width, height: contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const overrides = theme.overrides[mode];
  const sendTheme = useEffectEvent(() => {
    frame.current?.contentWindow?.postMessage({
      type: PREVIEW_THEME,
      mode,
      variables: getThemeVariables(overrides, true),
    }, window.location.origin);
  });

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data === PREVIEW_READY) sendTheme();
      if (event.data === PREVIEW_RENDERED) setStatus("ready");
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(() => {
    if (status === "ready") sendTheme();
  }, [mode, overrides, status]);

  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("error"), 20_000);
    return () => window.clearTimeout(timer);
  }, [attempt, status]);

  function reload() {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }

  return (
    <section className="space-y-4" aria-labelledby="native-preview-title">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="native-preview-title" className="text-2xl font-semibold">HeroUI Native</h1>
        <Button variant="ghost" isIconOnly aria-label="Reload preview" onPress={reload}>
          <RefreshCw size={16} aria-hidden="true" />
        </Button>
      </header>
      <div className="flex flex-wrap items-end gap-3">
        <Select className="min-w-48" value={device} onChange={(key) => {
          if (typeof key === "string") {
            if (key === "custom" && !custom) setCustom(size);
            setDevice(key);
          }
        }}>
          <Label>Viewport</Label>
          <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
          <Select.Popover>
            <ListBox>
              {DEVICE_PRESETS.map(({ id, label }) => (
                <ListBox.Item key={id} id={id}>{label}<ListBox.ItemIndicator /></ListBox.Item>
              ))}
              <ListBox.Item id="custom">Custom<ListBox.ItemIndicator /></ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
        {device === "custom" && dimensions.map((dimension) => (
          <NumberField key={dimension} className="w-24" minValue={160} maxValue={4096} step={1}
            formatOptions={{ useGrouping: false }} value={size[dimension]}
            onChange={(value) => {
              if (Number.isFinite(value)) setCustom((current) => ({ ...(current ?? size), [dimension]: value }));
            }}>
            <Label className="capitalize">{dimension} (px)</Label>
            <NumberField.Group><NumberField.Input /></NumberField.Group>
          </NumberField>
        ))}
        {device !== "custom" && <p className="pb-2 text-sm text-muted">{size.width} × {size.height} px</p>}
      </div>
      <div
        ref={stage}
        className="grid h-[clamp(30rem,77dvh,58rem)] place-items-center overflow-clip rounded-xl border border-separator bg-surface p-2"
      >
        <div className="relative" style={{ width: width * scale, height: height * scale }}>
          {/* Scale the bezel and the iframe together so the runtime keeps its logical viewport. */}
          <div
            className="absolute top-0 left-0 origin-top-left overflow-hidden rounded-[2rem] border-8 border-[#26272c] bg-background"
            style={{ width, height, transform: `scale(${scale})` }}
          >
            <iframe
              key={attempt}
              ref={frame}
              title="HeroUI Native preview"
              src={previewUrl}
              className={status === "ready" ? "block size-full border-0" : "invisible size-full border-0"}
              onLoad={(event) => event.currentTarget.contentWindow?.postMessage(PREVIEW_PING, window.location.origin)}
              onError={() => setStatus("error")}
            />
            {status !== "ready" && (
              <div className="absolute inset-0 grid place-content-center bg-background p-4 text-center">
                {status === "loading" ? <p role="status">Loading Expo Web…</p> : (
                  <>
                    <p role="alert">The Native preview could not load.</p>
                    <Button variant="secondary" className="mt-3" onPress={reload}>Retry</Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="text-xs text-muted">Expo Web preview. System UI and touch gestures can differ on iOS and Android.</p>
    </section>
  );
}
