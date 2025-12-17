"use client";

import Navbar from "../layout/Navbar";
import Button from "@/components/ui/Button";


export default function Hero() {
  return (
    <header
      className="relative min-h-screen bg-cover px-0 bg-center flex flex-col items-center text-white overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero.png')",
      }}
    >

    

      <Navbar />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold pt-44">
          We Love To Paint
        </h1>

        <p className="mt-4 text-lg md:text-xl pt-4 capitalize max-w-[520px] mx-auto pb-8">
          Welcome to ABC painting Services, your one-stop solution for exceptional painting services!
        </p>

        <Button>Get a Quote</Button>
      </div>
    </header>
  );
}
