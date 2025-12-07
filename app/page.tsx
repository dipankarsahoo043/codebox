import { Button } from "@/components/ui/button";
import Image from "next/image";
import Header from "./_components/Header";
import Hero from "./_components/Hero";

 /**
  * Default home page component
  * @returns 
  */
export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Header Section */}
      <Header />
       
      {/* Hero Section */}
      <Hero />
    </div>
  );
}
