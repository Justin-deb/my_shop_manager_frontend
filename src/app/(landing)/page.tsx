import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex flex-col justify-center space-y-10  pb-10">
      <Hero/>
      <div className="flex flex-row space-x-10 self-center w-400 h-140 p-10 rounded-xl border border-[#8990A8]/50 shadow-xl">
        <div className="">
          <h3 className="text-4xl font-medium">Not a store owner?</h3>
          <div className="text-xl">
            <p>
              Don't worry, you can still use this application.
            </p>
            <p>
              As a user you can login and check the status of the repair of your device
            </p>
          </div>
        </div>
        <img src="/Oregon2.jpg" alt="User interface" className="h-120 " />
      </div>
    </div>
  );
}
