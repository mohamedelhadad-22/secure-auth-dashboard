import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex justify-center items-center">
     
      <section className="rounded-lg shadow-lg p-5">{children}</section>
    </div>
  );
};

export default AuthLayout;
