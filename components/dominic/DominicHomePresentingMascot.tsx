import Image from "next/image";

export default function DominicHomePresentingMascot() {
  return (
    <div
      data-dominic-home-mascot="kneeling-presenting"
      className="relative h-[380px] w-full lg:h-[430px]"
    >
      <Image
        src="/brand/dominic-kneeling-presenting.webp"
        alt="DOMINIC, the DOM mascot, kneeling and presenting the DOMINIC workspace"
        fill
        priority
        sizes="(max-width: 980px) 100vw, 560px"
        className="object-contain object-bottom drop-shadow-[0_24px_55px_rgba(0,0,0,.68)]"
      />
    </div>
  );
}
