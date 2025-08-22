import BonoLogo from "./Icons/BonoLogo";

function RunningLine() {
  return (
    <div className="bg-black w-full flex flex-col items-center">
      <div className="overflow-hidden w-full">
        <div className="flex w-max animate-marquee gap-10 xl:gap-[110px]">
          {/* First set of logos */}
          {Array.from({ length: 8 }).map((_, i) => (
            <>
              <BonoLogo className="xl:w-[330px] h-auto w-[251px]" key={i}/>
            </>
          ))}
          {/* Second set of logos for seamless loop */}
          {Array.from({ length: 8 }).map((_, i) => (
            <>
              <BonoLogo className="xl:w-[330px] h-auto w-[251px]" key={i}/>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RunningLine