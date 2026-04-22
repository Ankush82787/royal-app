"use client";

export default function StoreDemo() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-primary text-white px-4 py-12">
      {/* Text Section */}
      <div className="text-center mb-12 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Royal - Royalty Manager
        </h1>
        <p className="text-xl opacity-90 leading-relaxed">
          Royal automates designer royalties for your Shopify store. Connect
          your store, assign designers to products, and let Royal handle the
          rest. Royalties are calculated from real sales data, billed
          automatically each month, and paid out through Stripe — no
          spreadsheets, no manual work.
        </p>
      </div>

      {/* Video Section */}
      <div className="w-full max-w-4xl">
        <video
          src="/Royality_demo_Shopify-1.mp4"
          controls
          autoPlay
          loop
          muted
          className="rounded-xl shadow-2xl w-full"
        />
      </div>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl w-full">
        <div className="text-center p-6">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Easy Setup</h3>
          <p className="opacity-80">ur Shopify store in minutes</p>
        </div>

        <div className="text-center p-6">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💰</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Automated Royalties</h3>
          <p className="opacity-80">Calculated from real sales data</p>
        </div>

        <div className="text-center p-6">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💳</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">
            Billing Payments on uses based
          </h3>
          <p className="opacity-80">Secure payouts handled automatically</p>
        </div>
      </div>
    </div>
  );
}
