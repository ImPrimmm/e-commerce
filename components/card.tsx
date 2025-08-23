import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoPeopleOutline } from "react-icons/io5";
// import { Room } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";

const Card = () => {
  return (
    <div className="bg-white shadow-lg rounded-sm transition duration-100 hover:shadow-sm">
      <div className="h-[260px] w-auto rounded-t-sm relative">
        <Image
          src={"/asset/hero.jpg"}
          width={384}
          height={256}
          alt="room image"
          className="w-full h-full object-cover rounded-t-sm"
        />
      </div>
      <div className="p-8">
        <h4 className="text-2xl font-medium">
          <Link
            // href={`/room/${room.id}`}
            href={"#"}
            className="hover:text-gray-800 transition duration-150"
          >
            {/* {room.name} */}
            wallpeper name
          </Link>
        </h4>
        <h4 className="text-2xl mb-7">
          <span className="font-semibold text-gray-600">
            {/* {formatCurrency(room.price)} */}
            price
          </span>
          <span className="text-gray-400 text-sm">/Night</span>
        </h4>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <IoPeopleOutline className="text-2xl text-gray-400" />
            <span className="text-gray-500">
              {/* {room.capacity === 1 ? "person" : "people"} */}
              size
            </span>
          </div>
          <Link
            // href={`/room/${room.id}`}
            href={"#"}
            className="px-6 py-2.5 md:px-10 md:py-3 font-semibold text-white bg-gray-700 rounded-sm hover:bg-gray-800 transition duration-150"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
