import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const DEMO_FPS = 30;
export const DEMO_DURATION_FRAMES = 210;

const ACCENT = "#2A4BFF";
const INK = "#0B0B0C";
const PAPER = "#FAFAF7";

const PhoneFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        width: 360,
        height: 740,
        borderRadius: 56,
        background: INK,
        padding: 12,
        boxShadow:
          "0 50px 100px -20px rgba(11,11,12,0.18), 0 30px 60px -30px rgba(11,11,12,0.22)",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 44,
          background: "#FFFFFF",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 110,
            height: 32,
            background: INK,
            borderRadius: 20,
            zIndex: 50,
          }}
        />
        {children}
      </div>
    </div>
  );
};

const StatusBar: React.FC = () => (
  <div
    style={{
      height: 54,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      fontSize: 13,
      fontWeight: 600,
      color: INK,
      position: "relative",
      zIndex: 10,
    }}
  >
    <span>9:41</span>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <div
        style={{
          width: 18,
          height: 10,
          border: `1.5px solid ${INK}`,
          borderRadius: 3,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 1,
            background: INK,
            borderRadius: 1,
          }}
        />
      </div>
    </div>
  </div>
);

const SafariScene: React.FC<{ progress: number; shareTapped: number }> = ({
  progress,
  shareTapped,
}) => {
  const tapScale = 1 - shareTapped * 0.12;
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <StatusBar />
      <div
        style={{
          padding: "8px 16px 12px",
          borderBottom: "1px solid #E5E5E5",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 36,
            background: "#F2F2F2",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            color: "#3C3C43",
          }}
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#3C3C43"
            strokeWidth="2.5"
            style={{ marginRight: 6 }}
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          babylist.com
        </div>
      </div>
      <div style={{ padding: "16px 20px", opacity: 1 - progress * 0.1 }}>
        <div
          style={{
            fontSize: 11,
            color: "#888",
            letterSpacing: 1.2,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Babylist Reviews
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            lineHeight: 1.15,
            color: INK,
            marginBottom: 10,
          }}
        >
          Best Convertible Cribs 2026
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <div
            style={{
              flex: 1,
              height: 110,
              borderRadius: 12,
              background:
                "linear-gradient(135deg,#E8DFD3 0%,#C9B89A 50%,#A8916F 100%)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 18,
                right: 18,
                height: 40,
                background: "#8C7553",
                borderRadius: 4,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 18,
                width: 6,
                height: 80,
                background: "#705B3E",
                borderRadius: 1,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 14,
                right: 18,
                width: 6,
                height: 80,
                background: "#705B3E",
                borderRadius: 1,
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: INK,
                marginBottom: 4,
              }}
            >
              Babyletto Hudson 3-in-1
            </div>
            <div style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>
              $419 · Model 4860
            </div>
            <div style={{ fontSize: 11, color: "#888", lineHeight: 1.5 }}>
              Mattress height adjusts to 4 positions. Converts to toddler bed.
            </div>
          </div>
        </div>
        <div
          style={{
            height: 8,
            borderRadius: 4,
            background: "#F1F1F1",
            marginBottom: 6,
            width: "100%",
          }}
        />
        <div
          style={{
            height: 8,
            borderRadius: 4,
            background: "#F1F1F1",
            marginBottom: 6,
            width: "92%",
          }}
        />
        <div
          style={{
            height: 8,
            borderRadius: 4,
            background: "#F1F1F1",
            width: "68%",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 78,
          background: "rgba(247,247,247,0.96)",
          borderTop: "1px solid #E0E0E0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "0 22px",
          backdropFilter: "blur(10px)",
        }}
      >
        <SafariIcon name="back" color="#9A9A9A" />
        <SafariIcon name="forward" color="#9A9A9A" />
        <div
          style={{
            transform: `scale(${tapScale})`,
            transition: "transform 0.1s",
            position: "relative",
          }}
        >
          <SafariIcon name="share" color={ACCENT} highlight={shareTapped > 0} />
        </div>
        <SafariIcon name="book" color="#9A9A9A" />
        <SafariIcon name="tabs" color="#9A9A9A" />
      </div>
    </AbsoluteFill>
  );
};

const SafariIcon: React.FC<{
  name: "back" | "forward" | "share" | "book" | "tabs";
  color: string;
  highlight?: boolean;
}> = ({ name, color, highlight }) => {
  const ringScale = highlight ? 1 : 0;
  return (
    <div style={{ position: "relative", width: 30, height: 30 }}>
      {highlight && (
        <div
          style={{
            position: "absolute",
            inset: -8,
            borderRadius: "50%",
            background: `${ACCENT}22`,
            transform: `scale(${ringScale})`,
            transition: "transform 0.2s",
          }}
        />
      )}
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ position: "relative" }}
      >
        {name === "back" && <path d="M15 18l-6-6 6-6" />}
        {name === "forward" && <path d="M9 18l6-6-6-6" />}
        {name === "share" && (
          <>
            <path d="M12 3v13" />
            <path d="M7 8l5-5 5 5" />
            <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
          </>
        )}
        {name === "book" && (
          <>
            <path d="M4 4h16v16H4z" />
            <path d="M4 9h16" />
          </>
        )}
        {name === "tabs" && (
          <>
            <rect x="4" y="4" width="13" height="13" rx="2" />
            <path d="M9 8h11v11" />
          </>
        )}
      </svg>
    </div>
  );
};

const ShareSheet: React.FC<{ slide: number; hover: number; tap: number }> = ({
  slide,
  hover,
  tap,
}) => {
  const translateY = (1 - slide) * 100;
  return (
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }}>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#F2F2F7",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          transform: `translateY(${translateY}%)`,
          padding: "10px 12px 28px",
        }}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: "#C5C5CA",
            borderRadius: 2,
            margin: "0 auto 14px",
          }}
        />
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 14,
            padding: "12px 14px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 10,
              background:
                "linear-gradient(135deg,#E8DFD3 0%,#C9B89A 50%,#A8916F 100%)",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: INK,
                marginBottom: 2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Best Convertible Cribs 2026
            </div>
            <div style={{ fontSize: 12, color: "#8E8E93" }}>babylist.com</div>
          </div>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8E8E93"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>

        <ShareRow
          label="Messages"
          color="#4CD964"
          icon="message"
          highlight={0}
        />
        <ShareRow
          label="Save to shared library"
          color={ACCENT}
          icon="bookmark"
          accent
          highlight={hover}
          tap={tap}
        />
        <ShareRow label="Notes" color="#FFCC00" icon="note" highlight={0} />
        <ShareRow label="Copy" color="#8E8E93" icon="copy" highlight={0} />
      </div>
    </AbsoluteFill>
  );
};

const ShareRow: React.FC<{
  label: string;
  color: string;
  icon: "message" | "bookmark" | "note" | "copy";
  accent?: boolean;
  highlight: number;
  tap?: number;
}> = ({ label, color, icon, accent, highlight, tap = 0 }) => {
  const bg = accent
    ? `rgba(42,75,255,${0.06 + highlight * 0.1})`
    : "transparent";
  const scale = 1 - tap * 0.04;
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 14,
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 8,
        position: "relative",
        overflow: "hidden",
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: bg,
        }}
      />
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icon === "message" && (
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          )}
          {icon === "bookmark" && (
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          )}
          {icon === "note" && (
            <>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </>
          )}
          {icon === "copy" && (
            <>
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </>
          )}
        </svg>
      </div>
      <span
        style={{
          fontSize: 15,
          color: INK,
          fontWeight: accent ? 600 : 400,
          position: "relative",
          flex: 1,
        }}
      >
        {label}
      </span>
      {accent && highlight > 0 && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke={ACCENT}
          strokeWidth="2.5"
          style={{ position: "relative", opacity: highlight }}
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      )}
    </div>
  );
};

const SavedToast: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }}>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${0.85 + progress * 0.15})`,
          background: "rgba(20,20,20,0.92)",
          backdropFilter: "blur(20px)",
          padding: "28px 32px",
          borderRadius: 22,
          width: 220,
          textAlign: "center",
          opacity: progress,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: ACCENT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 14px",
          }}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 17,
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          Saved
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 13,
            lineHeight: 1.4,
          }}
        >
          Shared with Sam
        </div>
      </div>
    </AbsoluteFill>
  );
};

const LibraryScene: React.FC<{
  progress: number;
  typedChars: number;
  resultsProgress: number;
}> = ({ progress, typedChars, resultsProgress }) => {
  const query = "crib".slice(0, typedChars);
  return (
    <AbsoluteFill
      style={{
        background: PAPER,
        opacity: progress,
      }}
    >
      <StatusBar />
      <div style={{ padding: "8px 20px 16px" }}>
        <div
          style={{
            fontSize: 11,
            color: "#8E8E93",
            letterSpacing: 1.2,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Shared library
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: INK }}>
            Tay & Sam
          </div>
          <div style={{ display: "flex", marginLeft: 8 }}>
            <Avatar letter="T" color="#2A4BFF" />
            <Avatar letter="S" color="#F97316" offset />
          </div>
        </div>
      </div>

      <div style={{ padding: "0 20px 14px" }}>
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 12,
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            border: "1px solid #ECECEC",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8E8E93"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <span style={{ fontSize: 15, color: INK }}>
            {query}
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: 16,
                background: ACCENT,
                marginLeft: 1,
                verticalAlign: "middle",
                opacity: typedChars < 4 ? 1 : 0,
              }}
            />
          </span>
        </div>
        {typedChars > 0 && (
          <div
            style={{
              fontSize: 11,
              color: "#8E8E93",
              marginTop: 10,
              letterSpacing: 0.6,
            }}
          >
            Searching inside images
          </div>
        )}
      </div>

      <div style={{ padding: "0 20px" }}>
        <ResultsGrid progress={resultsProgress} />
      </div>
    </AbsoluteFill>
  );
};

const Avatar: React.FC<{ letter: string; color: string; offset?: boolean }> = ({
  letter,
  color,
  offset,
}) => (
  <div
    style={{
      width: 28,
      height: 28,
      borderRadius: "50%",
      background: color,
      color: "#FFFFFF",
      fontSize: 12,
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "2px solid #FAFAF7",
      marginLeft: offset ? -10 : 0,
    }}
  >
    {letter}
  </div>
);

const ResultsGrid: React.FC<{ progress: number }> = ({ progress }) => {
  const results = [
    {
      saver: "S",
      saverColor: "#F97316",
      gradient:
        "linear-gradient(135deg,#E8DFD3 0%,#C9B89A 50%,#A8916F 100%)",
      title: "Babyletto Hudson",
      detail: "$419 · crib",
      crib: true,
    },
    {
      saver: "T",
      saverColor: "#2A4BFF",
      gradient:
        "linear-gradient(135deg,#F5EFE6 0%,#E8DAC2 60%,#CFB890 100%)",
      title: "DaVinci Kalani",
      detail: "$199 · crib",
      crib: true,
    },
    {
      saver: "S",
      saverColor: "#F97316",
      gradient: "linear-gradient(135deg,#EFE3D3 0%,#D6BC93 100%)",
      title: "IKEA SUNDVIK",
      detail: "$179 · crib",
      crib: true,
    },
    {
      saver: "T",
      saverColor: "#2A4BFF",
      gradient: "linear-gradient(135deg,#EAE0D0 0%,#B89668 100%)",
      title: "Pottery Barn Kendall",
      detail: "$899 · crib",
      crib: true,
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
      }}
    >
      {results.map((r, i) => {
        const delay = i * 0.12;
        const local = Math.max(0, Math.min(1, (progress - delay) / 0.4));
        return (
          <div
            key={i}
            style={{
              opacity: local,
              transform: `translateY(${(1 - local) * 14}px)`,
              borderRadius: 12,
              overflow: "hidden",
              background: "#FFFFFF",
              border: "1px solid #ECECEC",
            }}
          >
            <div
              style={{
                height: 110,
                background: r.gradient,
                position: "relative",
              }}
            >
              {r.crib && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 12,
                      left: 16,
                      right: 16,
                      height: 32,
                      background: "#8C7553",
                      borderRadius: 3,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 12,
                      left: 16,
                      width: 5,
                      height: 64,
                      background: "#705B3E",
                      borderRadius: 1,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 16,
                      width: 5,
                      height: 64,
                      background: "#705B3E",
                      borderRadius: 1,
                    }}
                  />
                </>
              )}
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: r.saverColor,
                  color: "#FFFFFF",
                  fontSize: 10,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #FFFFFF",
                }}
              >
                {r.saver}
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 6,
                  left: 6,
                  background: "rgba(255,255,255,0.92)",
                  padding: "2px 6px",
                  borderRadius: 4,
                  fontSize: 9,
                  fontWeight: 600,
                  color: ACCENT,
                }}
              >
                crib
              </div>
            </div>
            <div style={{ padding: "8px 10px" }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: INK,
                  marginBottom: 2,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {r.title}
              </div>
              <div style={{ fontSize: 10, color: "#8E8E93" }}>{r.detail}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Caption: React.FC<{ text: string; visible: number }> = ({
  text,
  visible,
}) => (
  <div
    style={{
      position: "absolute",
      top: "10%",
      left: "50%",
      transform: `translate(-50%, ${(1 - visible) * -12}px)`,
      opacity: visible,
      fontSize: 22,
      fontWeight: 600,
      color: INK,
      letterSpacing: -0.3,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const articleShareTap = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 200 },
    durationInFrames: 8,
  });

  const shareSheetSlide = spring({
    frame: frame - 38,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const saveHover = interpolate(frame, [55, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const saveTap = spring({
    frame: frame - 72,
    fps,
    config: { damping: 14, stiffness: 250 },
    durationInFrames: 6,
  });

  const toastProgress = interpolate(frame, [80, 92, 115, 125], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneSwitch = interpolate(frame, [125, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const typedChars = Math.min(
    4,
    Math.max(0, Math.floor((frame - 145) / 5))
  );

  const resultsProgress = interpolate(frame, [170, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const caption1Visible = interpolate(frame, [10, 25, 90, 105], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const caption2Visible = interpolate(
    frame,
    [130, 145, 195, 208],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const loopFade = interpolate(frame, [200, 209], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: PAPER,
        fontFamily:
          "Inter, -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        opacity: loopFade,
      }}
    >
      <Caption text="Tay saves through the Share Sheet" visible={caption1Visible} />
      <Caption text="Sam finds it by the text inside" visible={caption2Visible} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 60,
        }}
      >
        <div style={{ position: "relative" }}>
          <PhoneFrame>
            {phoneSwitch < 1 && (
              <SafariScene
                progress={phoneSwitch}
                shareTapped={articleShareTap}
              />
            )}
            {frame >= 38 && frame <= 92 && (
              <ShareSheet
                slide={shareSheetSlide}
                hover={saveHover}
                tap={saveTap}
              />
            )}
            {frame >= 80 && frame <= 125 && (
              <SavedToast progress={toastProgress} />
            )}
            {phoneSwitch > 0 && (
              <LibraryScene
                progress={phoneSwitch}
                typedChars={typedChars}
                resultsProgress={resultsProgress}
              />
            )}
          </PhoneFrame>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
