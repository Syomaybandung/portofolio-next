import Image from "next/image";

export default function Hero({ nama, tagline }) {
    return (
        <section className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
            <Image
                src="/foto-profil.jpg"
                alt={nama}
                width={180}
                height={180}
                loading="eager"
                className="rounded-full border-4 border-aksen"
            />
            <div>
                <h1 className="text-3xl font-bold text-utama">Halo, saya {nama}!</h1>
                <p className="text-lg text-gray-600">{tagline}</p>  
            </div>
        </section>
    );
}