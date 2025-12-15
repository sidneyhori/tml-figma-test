"use client";

/* eslint-disable @next/next/no-img-element */

// Figma asset URLs from node 15:3291
const heroImage = "https://www.figma.com/api/mcp/asset/f6c09be1-74b4-491f-b890-368a4d55851f";
const heroMask = "https://www.figma.com/api/mcp/asset/0bb34898-4a81-4ff6-b7cf-39cb40d8ce9f";

// Partner logos from node 15:3301 (scaled up 1.4x)
const partners = [
  { name: "Prenuvo", src: "https://www.figma.com/api/mcp/asset/710d19be-07d9-4793-951a-49e974452016", width: 138, height: 35 },
  { name: "Oura", src: "https://www.figma.com/api/mcp/asset/a18ed6e3-08e4-4c91-ba39-641cc59e39af", width: 81, height: 25 },
  { name: "PNOE", src: "https://www.figma.com/api/mcp/asset/b8997c10-17a8-45c8-9680-0ebe7e33911e", width: 112, height: 27 },
  { name: "Genometrics", src: "https://www.figma.com/api/mcp/asset/a376736e-baca-440e-a0d5-c6ae36cc8042", width: 150, height: 43 },
  { name: "Galleri", src: "https://www.figma.com/api/mcp/asset/81177f30-1d00-4f74-a5b0-70cf2ccd50ad", width: 129, height: 25 },
  { name: "Dr Frank Lipman", src: "https://www.figma.com/api/mcp/asset/2ae270c9-ca31-42b0-aae0-c4a296ef7af7", width: 203, height: 35 },
  { name: "Cellcolabs", src: "https://www.figma.com/api/mcp/asset/1a29c663-4f34-445a-9790-7e431be716a1", width: 91, height: 28 },
  { name: "Withings", src: "https://www.figma.com/api/mcp/asset/7128d57f-94eb-48ae-bba2-4606abfa0541", width: 141, height: 19 },
  { name: "Progress Pharmacy", src: "https://www.figma.com/api/mcp/asset/df8a21b7-4461-406b-80c9-5f3b0ab80093", width: 63, height: 18 },
];

// Duplicate partners for seamless scroll
const allPartners = [...partners, ...partners];

export default function Hero() {
  return (
    <section className="relative w-full h-[833px]">
      {/* Main Hero Image Area - fills full width */}
      <div className="absolute bg-[#22211c] h-[695px] left-0 top-0 w-full overflow-hidden">
        {/* Background image with low opacity - fills entire container */}
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.17] pointer-events-none"
        />

        {/* Masked hero image - the M shape with photo inside */}
        {/* Position the mask relative to the right side of viewport */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            maskImage: `url('${heroMask}')`,
            WebkitMaskImage: `url('${heroMask}')`,
            maskSize: "588.295px 597.982px",
            WebkitMaskSize: "588.295px 597.982px",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "calc(50% + 150px) 30px",
            WebkitMaskPosition: "calc(50% + 150px) 30px",
          }}
        >
          <img
            src={heroImage}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
        </div>

        {/* Headline Text */}
        <div className="absolute left-[122px] top-[147px] w-[440px]">
          <h1
            className="uppercase text-white m-0"
            style={{
              fontFamily: "'Acumin Variable', 'Helvetica Neue Condensed', 'Arial Narrow', sans-serif",
              fontSize: "75px",
              lineHeight: "0.95",
              letterSpacing: "0.64px",
              fontStretch: "extra-condensed",
            }}
          >
            <span style={{ fontWeight: 300, display: "block" }}>Live Your</span>
            <span style={{ fontWeight: 700 }}>Maximum </span>
            <span style={{ fontWeight: 300 }}>Life</span>
          </h1>
        </div>

        {/* Tagline Text */}
        <p
          className="absolute left-[122px] top-[400px] w-[499px] text-white m-0"
          style={{
            fontFamily: "'Acumin Variable', 'Helvetica Neue', Arial, sans-serif",
            fontSize: "18px",
            lineHeight: 1.5,
          }}
        >
          Quietly luxurious. Scientifically rigorous. Created for individuals who value exceptional health as part of an exceptional life.
        </p>
      </div>

      {/* Partner Logos Carousel with horizontal scroll animation */}
      <div className="absolute bottom-0 left-0 bg-[#5e5b57] h-[138px] w-full overflow-hidden">
        <div
          className="absolute flex items-center gap-20 opacity-[0.44] animate-scroll"
          style={{
            top: "54px",
            whiteSpace: "nowrap",
          }}
        >
          {allPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="relative shrink-0"
              style={{ width: partner.width, height: partner.height }}
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="absolute inset-0 max-w-none object-contain pointer-events-none w-full h-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes for scroll animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
