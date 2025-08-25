import Image from "next/image";
import Link from "next/link";

const HeroBanner = () => {
  return (
    <div className="relative h-screen text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/asset/hero.jpg"
          alt="Hero Image"
          fill
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="absolute inset-0 flex flex-col  items-center justify-center h-full text-center">
        <h1 className="text-7xl font-extrabold leading-tight mb-3 capitalize ">
          Style Your Space
        </h1>
        <p className="text-xl text-yellow-300 mb-8 ">
          Get Special offer just for now.
        </p>
        <div className="flex gap-5">
          <Link
            href="/products"
            className="bg-black hover:text-yellow-300  py-2 px-6 md:px-10 text-lg font-semibold hover:scale-105 hover:shadow-lg"
          >
            Buy Now
          </Link>
          <Link
            href="/contact"
            className="bg-transparent border border-yellow-400 text-white hover:text-black hover:bg-yellow-500 py-2 px-6 md:px-10 text-lg font-semibold hover:scale-105 hover:shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
