import { Metadata } from "next";
import Image from "next/image";
import { IoEyeOutline, IoLocateOutline } from "react-icons/io5";
import HeaderSection from "@/components/header-section";

export const metadata: Metadata = {
  title: "About",
  description: "Who We Are",
};

const AboutPage = () => {
  return (
    <div>
      <HeaderSection title="About Us" subtitle="Style Your Space." />
      <div className="max-w-screen-xl mx-auto py-5 px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <Image
            src="/asset/about.jpg"
            alt="about Image"
            width={700}
            height={700}
            className="rounded-lg shadow-lg"
          />
          <div className="relative flex flex-col justify-center items-center text-center">
            <h1 className="text-5xl font-semibold text-gray-900 mb-4">
              Who We Are
            </h1>
            <p className="text-gray-700 py-5">
              We are a passionate team dedicated to redefining home interiors
              with high-quality, stylish, and affordable wallpapers. Our goal is
              to make every wall a reflection of your personality, turning
              houses into homes filled with warmth, character, and creativity.
            </p>
            <ul className="list-item space-y-6">
              <li className="flex gap-5">
                <div className="flex-none mt-1">
                  <IoEyeOutline className="size-7" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-lg font-semibold mb-1">Vision :</h4>
                  <p className="text-gray-600">
                    To be the leading destination for premium and affordable
                    wallpapers, inspiring people to transform their spaces into
                    beautiful, unique, and personalized environments.
                  </p>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex-none mt-1">
                  <IoLocateOutline className="size-7" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-lg font-semibold mb-1">Mission :</h4>
                  <ul className="list-decimal list-inside text-gray-600 space-y-2">
                    <li>
                      Deliver high-quality wallpaper products that combine
                      style, durability, and affordability.
                    </li>
                    <li>
                      Provide a seamless and enjoyable shopping experience for
                      every customer.
                    </li>
                    <li>
                      Continuously innovate with new designs that match global
                      trends and customer needs.
                    </li>
                    <li>
                      Empower individuals to express their creativity through
                      wall designs that reflect their identity.
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
