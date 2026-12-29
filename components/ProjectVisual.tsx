type ProjectVisualProps = {
  projectId: string;
  number: string;
};

const visualLabels: Record<string, string> = {
  "product-sales-forecasting": "Forecast / Model",
  "agriculture-4": "Sensor / Field",
  "artwork-tracking": "GPS / Secure",
  "ecommerce-dashboard": "BI / KPI",
  "customer-behaviour": "Behaviour / Data",
  "slope-detection": "Vision / Angle",
  "license-plate-recognition": "Vision / OCR",
};

export default function ProjectVisual({
  projectId,
  number,
}: ProjectVisualProps) {
  const label = visualLabels[projectId] ?? "Data / Project";


if (projectId === "license-plate-recognition") {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src="/images/projects/license-plate-recognition.png.jpeg"
        alt="Car license plate recognition system running on NVIDIA Jetson Nano"
        className="h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#ffffff]/15" />

      <span className="absolute bottom-4 left-4 font-editorial text-6xl leading-none text-[#151515]/70 drop-shadow-md">
        {number}
      </span>

      <span className="absolute right-4 top-4 bg-[#ffffff]/45 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        Vision / OCR
      </span>
    </div>
  );
}


if (projectId === "ecommerce-dashboard") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/ecommerce-dashboard.png"
        alt="E-Commerce Sales Dashboard created in Power BI"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/20" />

      <span className="absolute right-4 top-4 bg-[#ffffff]/65 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        Power BI / KPI
      </span>
    </div>
  );
}

if (projectId === "slope-detection") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/slope-detection.png"
        alt="Slope Detection System running in OpenMV IDE on Arduino Nicla Vision"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/20" />

      <span className="absolute right-4 top-4 bg-[#ffffff]/65 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        Nicla Vision / OpenMV
      </span>
    </div>
  );
}



if (projectId === "product-sales-forecasting") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/product-sales.png"
        alt="Product sales forecasting comparison using XGBoost and ARIMA"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/15" />

      <span className="absolute right-4 top-4 bg-[#ffffff] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        XGBoost / ARIMA
      </span>
    </div>
  );
}



if (projectId === "customer-behaviour") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/customer-behaviour-dashboard.png"
        alt="Customer Behavior Dashboard showing customer and sales analysis"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/15" />

      <span className="absolute right-4 top-4 bg-[#ffffff] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        Python / PostgreSQL
      </span>
    </div>
  );
}


if (projectId === "agriculture-4") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/agriculture-4.png"
        alt="Anonymised IoT sensor monitoring interface for agricultural data analytics"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/15" />

      <span className="absolute right-4 top-4 bg-[#ffffff] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        IoT / Sensor Data
      </span>
    </div>
  );
}


if (projectId === "artwork-tracking") {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ffffff] p-3">
      <img
        src="/images/projects/artwork-tracking.png"
        alt="Smart artwork tracking and security system prototype dashboard"
        className="h-full w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-3 border border-black/15" />

      <span className="absolute right-4 top-4 bg-[#ffffff] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#151515]">
        Prototype / IoT Security
      </span>
    </div>
  );
}





  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#151515_1px,transparent_1px),linear-gradient(to_bottom,#151515_1px,transparent_1px)] [background-size:32px_32px]" />

      {projectId === "product-sales-forecasting" && (
        <svg
          viewBox="0 0 500 320"
          className="relative z-10 h-[78%] w-[84%]"
          aria-hidden="true"
        >
          <path
            d="M20 260 C65 230 75 245 110 210 S165 230 200 170 S255 195 290 115 S350 155 385 82 S435 110 480 34"
            fill="none"
            stroke="#151515"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M20 260 C72 226 105 232 140 200 S203 203 238 151 S300 164 340 106 S405 104 480 48"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
          <circle cx="385" cy="82" r="8" fill="#151515" />
          <circle cx="480" cy="34" r="8" fill="#151515" />
        </svg>
      )}

      {projectId === "agriculture-4" && (
        <div className="relative z-10 grid grid-cols-4 gap-5">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className={`h-4 w-4 rounded-full border-2 border-[#151515] ${
                index === 1 || index === 6 || index === 10
                  ? "bg-[#ffffff]"
                  : "bg-transparent"
              }`}
            />
          ))}
        </div>
      )}

      {projectId === "artwork-tracking" && (
        <>
          <div className="absolute inset-5 border border-[#ffffff]/30" />
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffffff]/60" />
          <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffffff]/70" />
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffffff]" />
        </>
      )}

      {projectId === "ecommerce-dashboard" && (
        <div className="relative z-10 grid w-[75%] grid-cols-3 gap-3">
          <div className="col-span-2 h-20 border border-[#151515]/55 bg-[#ffffff] p-3">
            <div className="h-2 w-1/2 bg-[#ffffff]" />
            <div className="mt-4 flex h-8 items-end gap-1">
              {[30, 55, 38, 70, 52, 85, 65].map((height, index) => (
                <span
                  key={index}
                  className="w-full bg-[#ffffff]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="h-20 border border-[#151515]/55 bg-[#ffffff] p-3">
            <div className="h-2 w-2/3 bg-[#ffffff]" />
            <div className="mt-4 h-8 w-8 rounded-full border-4 border-[#151515]/60 border-r-transparent" />
          </div>

          <div className="h-16 border border-[#151515]/45 bg-[#ffffff]" />
          <div className="h-16 border border-[#151515]/45 bg-[#ffffff]" />
          <div className="h-16 border border-[#151515]/45 bg-[#ffffff]" />
        </div>
      )}

      {projectId === "customer-behaviour" && (
        <div className="relative z-10 flex h-[58%] w-[72%] items-end justify-between gap-3 border-b border-[#151515]/50 px-3">
          {[35, 62, 44, 80, 56, 92].map((height, index) => (
            <div key={index} className="flex h-full flex-1 items-end">
              <span
                className="w-full bg-[#ffffff]"
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
      )}

      {projectId === "slope-detection" && (
        <>
          <div className="absolute bottom-[18%] left-[8%] h-px w-[84%] -rotate-[22deg] bg-[#ffffff]" />
          <div className="absolute bottom-[34%] left-[12%] h-px w-[72%] -rotate-[22deg] bg-[#ffffff]" />
          <div className="absolute bottom-[50%] left-[18%] h-px w-[60%] -rotate-[22deg] bg-[#ffffff]" />
          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 border border-[#ffffff]/65" />
        </>
      )}

      {projectId === "license-plate-recognition" && (
        <div className="relative z-10 h-[54%] w-[74%] border-2 border-[#151515]/65">
          <div className="absolute left-1/2 top-1/2 h-[42%] w-[58%] -translate-x-1/2 -translate-y-1/2 border-2 border-[#151515]/65">
            <span className="absolute -top-5 left-0 text-[8px] font-bold tracking-[0.12em] text-black/60">
              DETECTED
            </span>
            <span className="absolute -bottom-6 right-0 text-[8px] font-bold tracking-[0.12em] text-black/60">
              98.4%
            </span>
          </div>
        </div>
      )}

      <span
        className={`absolute bottom-4 left-4 font-editorial text-6xl leading-none ${
          projectId === "artwork-tracking" || projectId === "slope-detection"
            ? "text-[#151515]/30"
            : "text-[#151515]/25"
        }`}
      >
        {number}
      </span>

      <span
        className={`absolute right-4 top-4 text-[9px] font-bold uppercase tracking-[0.14em] ${
          projectId === "artwork-tracking" || projectId === "slope-detection"
            ? "text-[#151515]/70"
            : "text-black/55"
        }`}
      >
        {label}
      </span>
    </div>
  );
}