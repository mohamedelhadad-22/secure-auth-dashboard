import React from "react";
import Image from "next/image";

const AuthImg = () => {
  return (
    <Image
      className="mx-auto"
      src={"/images/enter.webp"}
      width={50}
      height={50}
      alt="Login Image"
      loading="eager"
    />
  );
};

export default AuthImg;
