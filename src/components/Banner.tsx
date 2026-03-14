import Image from "next/image";

export default function Banner() {
  return (
    <section className="relative w-full h-[400px]">
      <Image
        src="/img/banner.png"
        alt="Event Banner"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-black/50 text-white p-8 rounded-lg max-w-2xl text-center">
          <h1 className="text-3xl font-bold mb-4">
            where every event finds its venue
          </h1>
          <p className="text-lg leading-relaxed">
            Finding the perfect venue has never been easier. Whether it's a wedding,
            corporate event, or private party, we connect people to the perfect place.
          </p>
        </div>
      </div>
    </section>
  );
}
