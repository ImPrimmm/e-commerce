import Image from "next/image";
import Link from "next/link";
import {
  IoLogoInstagram,
  IoLogoFacebook,
  IoLogoYoutube,
} from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-black">
      <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
        <div className="grid md:grid-cols-3 gap-7">
          <div className="">
            <Link href="/" className="block">
              <Image src="/asset/logo.png" width={100} height={50} alt="logo" />
            </Link>
            <p className="text-gray-400">
              We provide high-quality wallpapers with a wide selection of
              modern, minimalist, and premium designs. Our mission is to create
              a cozy and aesthetic atmosphere for your space through our best
              products.
            </p>
          </div>
          <div className="">
            <div className="flex gap-20">
              <div className="flex-1 md:flex-none">
                <h4 className="mb-8 text-xl font-semibold text-white">
                  Customer Service
                </h4>
                <ul className="list-item space-y-5 text-gray-400">
                  <li>
                    <Link href="/">Help Center</Link>
                  </li>
                  <li>
                    <Link href="/policy">Return Policy</Link>
                  </li>
                  <li>
                    <Link href="/shippingPayment">Shipping & Payment</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact Us</Link>
                  </li>
                </ul>
              </div>

              <div className="flex-1 md:flex-none">
                <h4 className="mb-8 text-xl font-semibold text-white">
                  Information
                </h4>
                <ul className="list-item space-y-5 text-gray-400">
                  <li>
                    <Link href="#">About Store</Link>
                  </li>
                  <li>
                    <Link href="#">Blog & Decoration Ideas</Link>
                  </li>
                  <li>
                    <Link href="#">FAQ</Link>
                  </li>
                  <li>
                    <Link href="#">Terms & Conditions</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="">
            <h4 className="mb-8 text-xl font-semibold text-white">Follow Us</h4>
            <p className="text-gray-400">
              Stay connected with us on social media for the latest promotions,
              design ideas, and home decoration inspiration.
            </p>
            <div className="flex flex-row gap-5 mt-5 text-2xl">
              <IoLogoInstagram className="size-8 text-gray-400 hover:text-white cursor-pointer" />
              <IoLogoFacebook className="size-8 text-gray-400 hover:text-white cursor-pointer" />
              <IoLogoYoutube className="size-8 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto px-4 border-t border-gray-500 py-8 text-center text-base text-gray-500">
        &copy; Copyright 2025 | SMK ANGKASA HUSEIN SASTRANEGARA.
      </div>
    </footer>
  );
};

export default Footer;
