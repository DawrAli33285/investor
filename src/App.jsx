import { useState } from "react";

const photos = [
  "https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/listings/a692f61d-94c3-4828-8b82-81adb162fcf7/a957cf92-2dd3-4ed6-a1d7-3631ff63368e.jpg",
  "https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/listings/a692f61d-94c3-4828-8b82-81adb162fcf7/88ddf2c1-bc98-4983-8e12-f76fee6e294a.jpg",
  "https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/listings/a692f61d-94c3-4828-8b82-81adb162fcf7/7d597df9-f0f8-48b3-bd20-ef266a20da44.jpg",
  "https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/listings/a692f61d-94c3-4828-8b82-81adb162fcf7/3c77e858-dde2-41b2-ad32-cf4d90197925.jpg",
  "https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/listings/a692f61d-94c3-4828-8b82-81adb162fcf7/0d98591e-1355-4cf3-bcbe-18586399728e.jpg",
];

const BRAND = "#0369A1";
const BRAND_LIGHT = "#b3d2e3";

const Badge = ({ label, variant }) => {
  const styles =
    variant === "good"
      ? "bg-green-100 text-green-700 border border-green-200"
      : "bg-amber-100 text-amber-700 border border-amber-200";
  return (
    <span className={`text-xs font-bold px-3 py-1 rounded-full ${styles}`}>
      {label}
    </span>
  );
};

const ComponentRow = ({ icon, label, condition }) => (
  <>
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="bg-gray-100 p-2 rounded-full text-gray-600">{icon}</div>
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
      <Badge label={condition} variant={condition.toLowerCase()} />
    </div>
    <hr className="border-gray-100" />
  </>
);

export default function ListingPage() {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav
        className="h-14 flex items-center px-6 shadow-sm"
        style={{ backgroundColor: BRAND }}
      >
        <span className="text-white text-xl font-bold tracking-wide">
          InvestorBase
        </span>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Photo Gallery */}
        <div className="relative rounded-2xl overflow-hidden bg-black h-72 md:h-[420px] shadow-xl mb-6">
          <img
            src={photos[activePhoto]}
            alt="Property"
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm">
            Rental for your portfolio
          </div>
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow">
            ⊞ See All 33 Photos
          </div>
          {/* Thumbnails */}
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {photos.map((p, i) => (
              <button
                key={i}
                onClick={() => setActivePhoto(i)}
                className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                  i === activePhoto ? "border-white scale-110 shadow-lg" : "border-white/40 opacity-70"
                }`}
              >
                <img src={p} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Address + Price */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4 flex-shrink-0" style={{ color: BRAND }} fill="currentColor" viewBox="0 0 384 512">
                      <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z" />
                    </svg>
                    <h1 className="text-lg font-bold text-gray-800">
                      2832 25th Street Ensley, Birmingham, AL 35208
                    </h1>
                  </div>
                  <p className="text-sm text-gray-500 ml-6">Active Listing</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="text-3xl font-extrabold" style={{ color: BRAND }}>
                    $35,000
                  </p>
                  <p className="text-xs text-gray-500 font-medium">Starting price</p>
                </div>
              </div>

              <hr className="my-4 border-gray-100" />

              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { val: "2", label: "Bedrooms" },
                  { val: "1", label: "Baths" },
                  { val: "780", label: "Sqft" },
                ].map(({ val, label }) => (
                  <div key={label} className="bg-gray-50 rounded-xl py-3">
                    <p className="text-2xl font-bold" style={{ color: BRAND }}>{val}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* About This Deal */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-4">About This Deal</h2>
              <hr className="border-gray-100 mb-4" />
              <div className="text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  Here we have another rental that would fit nicely into your rental portfolio. The property will need some cosmetic repairs, but overall you can have a solid rental that would bring in some consistent cash flow. The rent ranges from <strong>$750 – $950/month</strong>.
                </p>
                <div>
                  <p className="font-bold text-gray-800 mb-2">Transaction Details</p>
                  <ul className="space-y-1.5 text-gray-600">
                    {[
                      ["Walkthrough Date", "Please contact me"],
                      ["Closing Date", "When title comes back"],
                      ["Occupancy", "Vacant"],
                      ["Access Instructions", "Set up a time frame"],
                      ["Title Company", "Shafritz & Dean"],
                      ["Earnest Money Required", "$3,000"],
                      ["Proof of Funds Required", "Yes"],
                    ].map(([k, v]) => (
                      <li key={k} className="flex gap-2">
                        <span className="font-medium text-gray-700 min-w-[160px]">{k}:</span>
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div
                className="w-full h-52 flex items-center justify-center text-sm text-gray-400 font-medium"
                style={{ background: "linear-gradient(135deg,#e0f2fe,#bae6fd)" }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="font-semibold" style={{ color: BRAND }}>
                    Birmingham, AL 35208
                  </p>
                  <p className="text-xs text-gray-400 mt-1">33.5043° N, 86.8686° W</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* CTA Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-base font-bold text-gray-800 mb-1">Let's take the next step</h3>
              <p className="text-sm text-gray-500 mb-5">
                We're here to help you craft a competitive offer to lock down this deal.
              </p>
              <button
                className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-md hover:opacity-90 transition-opacity mb-3"
                style={{ backgroundColor: BRAND }}
              >
                Make an Offer
              </button>
              <button
                className="w-full py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
                style={{ backgroundColor: BRAND_LIGHT, color: BRAND }}
              >
                Quick Financing
              </button>
            </div>

            {/* Major Components */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-base font-bold text-gray-800 mb-2">Major Components</h3>
              <ComponentRow
                icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13 18h-2v-2h2v2zm2-4H9v6h6v-6zm4-4.7V4h-3v2.6L12 3 2 12h3l7-6.31L19 12h3l-3-2.7z" /></svg>}
                label="Roof Condition"
                condition="Good"
              />
              <ComponentRow
                icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 512 512"><path d="M258.6 0c-1.7 0-3.4 .1-5.1 .5C168 17 115.6 102.3 130.5 189.3c2.9 17 8.4 32.9 15.9 47.4L32 224H29.4C13.2 224 0 237.2 0 253.4c0 1.7 .1 3.4 .5 5.1C17 344 102.3 396.4 189.3 381.5c17-2.9 32.9-8.4 47.4-15.9L224 480v2.6c0 16.2 13.2 29.4 29.4 29.4c1.7 0 3.4-.1 5.1-.5C344 495 396.4 409.7 381.5 322.7c-2.9-17-8.4-32.9-15.9-47.4L480 288h2.6c16.2 0 29.4-13.2 29.4-29.4c0-1.7-.1-3.4-.5-5.1C495 168 409.7 115.6 322.7 130.5c-17 2.9-32.9 8.4-47.4 15.9L288 32V29.4C288 13.2 274.8 0 258.6 0z" /></svg>}
                label="HVAC"
                condition="Fair"
              />
              <ComponentRow
                icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 512 512"><path d="M192 96v12L96 96c-17.7 0-32 14.3-32 32s14.3 32 32 32l96-12 31-3.9 1-.1 1 .1 31 3.9 96 12c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 12V96c0-17.7-14.3-32-32-32s-32 14.3-32 32z" /></svg>}
                label="Plumbing"
                condition="Good"
              />
              <div className="flex items-center justify-between pt-3">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 p-2 rounded-full text-gray-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 512 512"><path d="M0 64C0 28.7 28.7 0 64 0H352c35.3 0 64 28.7 64 64v64c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64z" /></svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">Cosmetic Quality</span>
                </div>
                <Badge label="Fair" variant="fair" />
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://gqhfgqiahynbedbzurzq.supabase.co/storage/v1/object/public/photos/avatars/xHhlWADUxRRZcWRzKLUI2bTqzJq1.jpg"
                  alt="Jeff"
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-800 text-sm">Jeff</p>
                  <p className="text-xs text-gray-500">Rama Real Estate</p>
                </div>
                <button
                  className="ml-auto text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                  style={{ backgroundColor: BRAND, color: "white" }}
                >
                  📞 Contact
                </button>
              </div>
              <button
                className="w-full py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: BRAND_LIGHT, color: BRAND }}
              >
                View All Listings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}