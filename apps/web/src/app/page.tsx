import Link from "next/link";
import { ArrowRight, Frown, Smile } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top utility links */}
      <div className="border-b border-gray-100 px-6 py-2 flex justify-end gap-4 text-xs text-gray-500">
        <Link href="#" className="hover:text-[var(--sbi-blue)]">Skip to main content</Link>
        <Link href="#" className="hover:text-[var(--sbi-blue)]">About OnlineSBI</Link>
        <Link href="#" className="hover:text-[var(--sbi-blue)]">Forms</Link>
        <Link href="#" className="hover:text-[var(--sbi-blue)]">Net Banking Branches</Link>
        <button className="bg-[var(--sbi-blue)] text-white px-3 py-1 rounded text-xs">
          SBI Home Loan
        </button>
        <button className="bg-green-600 text-white px-3 py-1 rounded text-xs">Language ▾</button>
      </div>

      {/* Logo + Nav */}
      <div className="px-6 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-[#1a5a96] flex items-center justify-center">
            <div className="w-4 h-6 bg-white rounded-sm" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
          </div>
          <span className="font-bold text-[var(--sbi-blue)] text-lg">SBI ONLINE</span>
        </div>
      </div>

      <nav className="bg-[var(--sbi-blue)] text-white text-sm">
        <div className="max-w-6xl mx-auto flex gap-6 px-6 py-2.5">
          {["Home", "Products & Services", "How Do I (Help)", "Manage Debit Card E-Mandate", "Contact Us"].map(
            (item) => (
              <Link key={item} href="#" className="hover:underline whitespace-nowrap">
                {item}
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Hero Banner */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, var(--sbi-banner-start) 0%, var(--sbi-banner-end) 100%)",
          minHeight: "320px",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-12 flex items-center justify-between">
          <div className="hidden md:block w-64 h-48 bg-white/30 rounded-lg" />
          <h1
            className="text-4xl md:text-5xl font-bold italic text-[var(--sbi-blue-dark)] text-center flex-1"
          >
            Personal Banking
          </h1>
          <div className="flex flex-col items-end gap-3">
            <Link
              href="/login"
              className="flex items-center gap-3 bg-[var(--sbi-blue-dark)] text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-[var(--sbi-blue)] transition-colors shadow-lg"
            >
              CONTINUE TO LOGIN
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight size={16} />
              </span>
            </Link>
            <p className="text-xs text-[var(--sbi-blue)] max-w-[200px] text-right">
              Dear Customer, OTP based login is introduced for added security
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pb-4 flex justify-end gap-4 text-[10px] text-[var(--sbi-blue)] underline">
          <Link href="#">RBI Limited Liability Policy</Link>
          <Link href="#">Privacy Statement</Link>
          <Link href="#">Disclosure</Link>
          <Link href="#">Terms of Service</Link>
        </div>
      </section>

      <div className="bg-gray-100 text-[10px] text-gray-600 px-6 py-2 text-center">
        By clicking on &quot;Continue to Login&quot; you agree to the terms and conditions of OnlineSBI
      </div>

      {/* Security Tips */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-center text-[var(--sbi-blue)] font-semibold text-lg mb-8">
          FOR YOUR OWN SECURITY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SecurityBox type="always" text="keep your computer free of malware" />
          <SecurityBox type="always" text="change your passwords periodically" />
          <SecurityBox type="never" text="respond to any communication seeking your passwords" />
          <SecurityBox type="never" text="reveal your passwords or card details to anyone" />
        </div>
      </section>

      {/* Info columns */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 text-sm text-gray-600">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Please ensure the following...</h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>Verify the URL begins with https://</li>
              <li>Check for the padlock symbol in your browser</li>
              <li>Use supported browsers: Chrome 97+, Firefox 96+, Edge 79+</li>
              <li>Keep your antivirus software updated</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Beware of Phishing attacks</h3>
            <p>
              SBI will never ask for your passwords, OTPs, or card details via email, phone, or SMS.
              Do not respond to suspicious communications. Report phishing immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-xs py-4 px-6 flex justify-between">
        <span>© State Bank of India (APM Id: Serv_Tran_552)</span>
        <span>Site best viewed at 1024 x 768 resolution</span>
      </footer>
    </div>
  );
}

function SecurityBox({ type, text }: { type: "always" | "never"; text: string }) {
  const isAlways = type === "always";
  return (
    <div className="border border-gray-200 bg-white p-6 relative min-h-[120px] flex items-center justify-center text-center">
      <div
        className={`absolute top-0 left-0 px-3 py-1 text-[10px] font-bold flex items-center gap-1 ${
          isAlways ? "text-green-600" : "text-red-600"
        }`}
        style={{
          background: "linear-gradient(135deg, #f0f0f0 50%, transparent 50%)",
          width: "80px",
          height: "40px",
        }}
      >
        {isAlways ? <Smile size={12} /> : <Frown size={12} />}
        {isAlways ? "ALWAYS" : "NEVER"}
      </div>
      <p className="text-sm text-gray-700 mt-4">{text}</p>
    </div>
  );
}
