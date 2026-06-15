import React from "react";

// Figma asset URLs
const imgLogo = "http://localhost:3845/assets/d6348ec1de7404d1529e67dffdd939c85ac8a45b.svg";
const imgChevronDown = "http://localhost:3845/assets/b7f93f97b5e4b93fbffb4676f6713195c8fa0781.svg";
const imgSearch = "http://localhost:3845/assets/211ae51de1dd8df7af966df788ea035e9fea007b.svg";
const imgGlobal = "http://localhost:3845/assets/3dabed2a65eac40c896ab735a343c463f3efd272.svg";
const imgArrowRight = "http://localhost:3845/assets/8ecdcc98fc9a0411fdf8f5da8feecdeaa946f4f1.svg";
const imgChatLogo = "http://localhost:3845/assets/babd30943ca7d01c344e9ef75bd5e706fafa1829.svg";
const imgOnlineDot = "http://localhost:3845/assets/59d3b9601beca9db4b136e2d0b518c23199be5e1.svg";
const imgChatHeaderDots = "http://localhost:3845/assets/c05013ff5ad8c67d27d1ba889c3ac56e60561c83.svg";
const imgChatIcon = "http://localhost:3845/assets/eb37795212bff7c3daf34236197e417e527a0a69.svg";
const imgAddIcon = "http://localhost:3845/assets/5931c3857c790379589f28e541511882d7ba29a9.svg";
const imgMicIcon = "http://localhost:3845/assets/6a54a3144c5100d37301ead69d1751ac7916ccb9.svg";
const imgChevronDownInput = "http://localhost:3845/assets/810cfddae32645d45c379e2ae97bfc338209c915.svg";
const imgGoogleCloud = "http://localhost:3845/assets/380ae9d6193c8d340b0699c738707c80c5f9c39c.svg";
const imgCisco = "http://localhost:3845/assets/44cbae7787346993923e6b5179e31320fbbb6ea7.svg";
const imgFordOtosanLeft = "http://localhost:3845/assets/6fe0c2c01efa05091871aecd2e97e6ffd50d1c47.svg";
const imgFordOtosanRight = "http://localhost:3845/assets/19f098b38ac1d50b37f632de7cf4f17eb7b9403f.svg";
const imgMicrosoft = "http://localhost:3845/assets/de158cfb12b9ee26d8896519edb21b26d83586d2.svg";
const imgServiceNow = "http://localhost:3845/assets/9a64167d007d785873f85868b57fb94c1cbb0030.svg";
const imgMayMobility = "http://localhost:3845/assets/75ed98778f186c932c7da6c91cdb672692951ad2.svg";

const suggestions = [
  "Proactive Quality Detection",
  "Cyber XDR",
  "API and MCP Security",
  "Cyber Threat Intelligence",
  "Usage-Based Insurance",
  "Managed Product SOC",
];

const navItems = [
  { label: "Products", hasArrow: true },
  { label: "Solutions", hasArrow: true },
  { label: "Resources", hasArrow: true },
  { label: "Partners", hasArrow: false },
  { label: "Company", hasArrow: true },
  { label: "Contact Us", hasArrow: false },
];

function Nav() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "25px 40px",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ width: 140, height: 28, flexShrink: 0 }}>
        <img src={imgLogo} alt="Upstream" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
        {navItems.map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 0, cursor: "pointer" }}>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: 16,
                color: "white",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
            {item.hasArrow && (
              <div style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={imgChevronDown} alt="" style={{ width: 14, height: 8 }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Right Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          <img src={imgSearch} alt="Search" style={{ width: 20, height: 20, cursor: "pointer" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <img src={imgGlobal} alt="" style={{ width: 20, height: 20 }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16, color: "white" }}>
              En
            </span>
            <img src={imgChevronDown} alt="" style={{ width: 14, height: 8 }} />
          </div>
        </div>
        <button
          style={{
            background: "white",
            border: "none",
            borderRadius: 999,
            padding: "10px 20px",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: "#0061FA",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Request a Demo
        </button>
      </div>
    </nav>
  );
}

function HeroText() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 60,
        flex: "0 0 auto",
        width: 639,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ position: "relative" }}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400,
              fontSize: 56,
              lineHeight: 1.2,
              color: "rgba(255,255,255,0.85)",
              letterSpacing: -2,
              margin: 0,
            }}
          >
            The Agentic AI Platform
            <br />
            for{" "}
            <strong
              style={{
                fontWeight: 700,
                color: "white",
                fontSize: 56,
              }}
            >
              Smart Mobility
            </strong>
          </p>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.6,
            color: "rgba(255,255,255,0.8)",
            margin: 0,
            maxWidth: 609,
          }}
        >
          Power cybersecurity and quality intelligence,{" "}
          <br />
          with agentic automation at scale.
        </p>
      </div>

      {/* CTA Button */}
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 20,
          background: "#0061FA",
          border: "4px solid rgba(255,255,255,0.29)",
          borderRadius: 40,
          paddingLeft: 30,
          paddingRight: 10,
          paddingTop: 10,
          paddingBottom: 10,
          height: 60,
          cursor: "pointer",
          width: "fit-content",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 18,
            color: "white",
            lineHeight: 1.6,
            whiteSpace: "nowrap",
          }}
        >
          Schedule a demo
        </span>
        <div
          style={{
            background: "white",
            borderRadius: 100,
            width: 42.5,
            height: 42.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <img src={imgArrowRight} alt="" style={{ width: 22.5, height: 22.5 }} />
        </div>
      </button>
    </div>
  );
}

function ChatWidget() {
  const cardW = 520;
  const cardH = 440;

  return (
    <div style={{ position: "relative", width: cardW + 80, height: cardH, flexShrink: 0 }}>
      {/* Glow background */}
      <div
        style={{
          position: "absolute",
          top: -40,
          left: -20,
          width: cardW + 120,
          height: cardH + 200,
          background: "rgba(0,97,250,0.55)",
          filter: "blur(120px)",
          borderRadius: 200,
          mixBlendMode: "hard-light",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      {/* Card */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 0,
          width: cardW,
          height: cardH,
          background: "rgba(255,255,255,0.02)",
          backdropFilter: "blur(100px)",
          border: "3px solid rgba(0,97,250,0.36)",
          borderRadius: 32,
          overflow: "hidden",
        }}
      >
        {/* Card Header */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <img src={imgChatLogo} alt="Upstream" style={{ width: 76, height: 15, objectFit: "contain" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <img src={imgOnlineDot} alt="" style={{ width: 6, height: 6 }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.47)" }}>
                Online
              </span>
            </div>
          </div>
          <img src={imgChatHeaderDots} alt="" style={{ width: 36, height: 9, objectFit: "contain" }} />
        </div>

        {/* Separator line */}
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 0,
            right: 0,
            height: 1,
            background: "rgba(255,255,255,0.08)",
          }}
        />

        {/* Title area */}
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <img src={imgChatIcon} alt="" style={{ width: 34, height: 34 }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: 17, color: "white", lineHeight: "26px" }}>
            What would you like to explore?
          </span>
        </div>

        {/* Suggestion pills */}
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 30,
            right: 30,
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            justifyContent: "center",
            padding: 4,
          }}
        >
          {suggestions.map((s) => (
            <button
              key={s}
              style={{
                background: "rgba(0,0,0,0.14)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 11,
                padding: "9px 16px",
                height: 36,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: 13,
                color: "white",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <div
          style={{
            position: "absolute",
            top: 295,
            left: 30,
            right: 30,
            height: 36,
            background: "rgba(238,245,255,0.05)",
            borderRadius: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 12px",
          }}
        >
          <img src={imgAddIcon} alt="" style={{ width: 14, height: 14, opacity: 0.5 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 44, height: 5, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} />
            <img src={imgChevronDownInput} alt="" style={{ width: 16, height: 16 }} />
            <img src={imgMicIcon} alt="" style={{ width: 16, height: 16 }} />
          </div>
        </div>

        {/* Powered by */}
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              background: "rgba(0,212,224,0.2)",
              borderRadius: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 7, height: 7, background: "#00d4e0", borderRadius: 6 }} />
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
            {"Powered by Upstream's purpose-built "}
            <strong style={{ fontWeight: 700, color: "white" }}>live digital twins</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

function TrustedBy() {
  const logos = [
    { src: imgGoogleCloud, alt: "Google Cloud", width: 160, height: 25 },
    { src: imgCisco, alt: "Cisco", width: 71, height: 37 },
    { src: null, alt: "Ford Otosan", width: 150, height: 18, compound: true },
    { src: imgMicrosoft, alt: "Microsoft", width: 127, height: 27 },
    { src: imgServiceNow, alt: "ServiceNow", width: 136, height: 20 },
    { src: imgMayMobility, alt: "May Mobility", width: 151, height: 28 },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 40,
        padding: "0 80px",
      }}
    >
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          fontSize: 16,
          color: "white",
          opacity: 0.6,
          letterSpacing: 1,
          margin: 0,
          textAlign: "center",
        }}
      >
        TRUSTED BY GLOBAL INDUSTRY LEADERS
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          flexWrap: "nowrap",
        }}
      >
        {[
          { src: imgGoogleCloud, alt: "Google Cloud", w: 130, h: 20 },
          { src: imgCisco, alt: "Cisco", w: 76, h: 28 },
          { src: imgFordOtosanRight, alt: "Ford Otosan", w: 130, h: 16 },
          { src: imgMicrosoft, alt: "Microsoft", w: 110, h: 22 },
          { src: imgServiceNow, alt: "ServiceNow", w: 120, h: 17 },
          { src: imgMayMobility, alt: "May Mobility", w: 130, h: 24 },
        ].map((logo) => (
          <div
            key={logo.alt}
            style={{
              opacity: 0.6,
              width: logo.w,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              style={{ maxWidth: logo.w, maxHeight: logo.h, objectFit: "contain", display: "block" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeaderLandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #000a2e 0%, #001466 30%, #0030b8 60%, #0040cc 80%, #0050d0 100%)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Ambient blue glow overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "60%",
          height: "80%",
          background: "radial-gradient(ellipse at 70% 30%, rgba(0,80,220,0.5) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "40%",
          height: "50%",
          background: "radial-gradient(ellipse at 20% 80%, rgba(0,10,60,0.8) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <Nav />

      {/* Hero Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 40px 0 160px",
          gap: 40,
          position: "relative",
          zIndex: 1,
          maxWidth: 1920,
          margin: "0 auto",
        }}
      >
        <HeroText />
        <ChatWidget />
      </div>

      {/* Trusted By */}
      <div
        style={{
          marginTop: 140,
          paddingBottom: 60,
          position: "relative",
          zIndex: 1,
        }}
      >
        <TrustedBy />
      </div>
    </div>
  );
}
