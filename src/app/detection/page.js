
import Navbar from "@/components/layout/Navbar";
import Topbar from "@/components/layout/Topbar";
import Background from "@/components/Background";
import Detection from "@/components/detection/Detection";

export default function DetectionPage() {
  return (
    <>
      <Background />
      <main className="relative z-10 min-h-screen overflow-hidden text-white">
        <Navbar />
        <Topbar />
        <Detection />
      </main>
    </>
  );
}
