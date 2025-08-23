import HeroBanner from "@/components/hero-banner";
import Main from "@/components/main";

export default function Home() {
  return (
    <div className="">
      <HeroBanner />
      <div className="mt-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold uppercase">Designs & Styles</h1>
          <p className="py-3">
          Browse our wallpaper collections and find the perfect design to elevate your walls with style and personality.
          </p>
        </div>
        <Main />
      </div>
    </div>
  );
}
