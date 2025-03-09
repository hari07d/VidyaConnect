import { Link } from "wouter";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div 
        className="w-full h-[120px]"
        style={{
          backgroundImage: "url('../../../attached_assets/Screenshot (292).png')",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat"
        }}
      />
    </header>
  );
}