import { Button } from "@/components/ui/button";
import Image from "next/image";

 /**
  * Default home page component
  * @returns 
  */
export default function Home() {
  return (
    <div>
      <h1 className="font-game text-2xl">Welcome to home page</h1>
      <Button>Subscribe</Button>
    </div>
  );
}
