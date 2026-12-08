import Image from "next/image";
import Link from "next/link";

const highlights = [
    "Thoughtful consultations",
    "Personalised beauty experiences",
    "Care in every detail",
];

export default function HomePage() {
    return (
        <>
            {/* Hero */}
            <section className="relative isolate min-h-[680px] overflow-hidden bg-[#171614] text-[#f8f6f1] lg:min-h-[760px]">

                {/* Background Images */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/home/hero-desktop.webp"
                        alt="Enrich Hair & Beauty luxury salon experience"
                        fill
                        priority
                        sizes="100vw"
                        className="hidden object-cover object-center sm:block"
                    />

                    <Image
                        src="/images/home/hero-mobile.webp"
                        alt="Enrich Hair & Beauty"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center sm:hidden"
                    />
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#171614]/95 via-[#171614]/75 to-[#171614]/15" />

                {/* Bottom Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#171614]/50 via-transparent to-[#171614]/10" />

                {/* Hero Content */}
                <div className="relative z-20 mx-auto flex min-h-[680px] max-w-[1600px] items-center px-6 py-24 sm:px-10 lg:min-h-[760px] lg:px-14">

                    <div className="max-w-[680px]">

                        <div className="mb-8 flex items-center gap-4">
                            <span className="h-px w-10 bg-[#c5a46d]" />
                            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#dfc79d]">
                                The Art of Beauty
                            </p>
                        </div>

                        <h1 className="font-serif text-[64px] font-normal leading-[0.98] tracking-[-0.035em] sm:text-[82px] lg:text-[100px]">
                            Beauty,
                            <br />
                            <span className="italic text-[#c5a46d]">
                                redefined.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-md text-sm leading-8 text-white/75 sm:text-base">
                            Discover a more personal approach to hair and beauty.
                            Thoughtful care, considered details and an experience
                            designed around you.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-5">

                            <Link
                                href="#booking"
                                className="inline-flex min-h-14 items-center justify-center bg-[#c5a46d] px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171614] transition-all duration-300 hover:bg-[#dfc79d]"
                            >
                                Book Your Experience
                            </Link>

                            <Link
                                href="#services"
                                className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-[#dfc79d]"
                            >
                                Explore Services
                                <span aria-hidden="true">↗</span>
                            </Link>

                        </div>

                        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-7">
                            {highlights.map((highlight) => (
                                <p
                                    key={highlight}
                                    className="text-[10px] tracking-wide text-white/65"
                                >
                                    <span className="mr-2 text-[#c5a46d]">✦</span>
                                    {highlight}
                                </p>
                            ))}
                        </div>

                    </div>
                </div>

                <div className="absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#c5a46d]/50 to-transparent" />

            </section>

            {/* About Section */}
            <section
                id="about"
                className="bg-[#f8f6f1] px-6 py-24 md:px-10 lg:px-14 lg:py-32"
            >
                <div className="mx-auto max-w-[1400px]">

                    <div className="max-w-[850px]">

                        <div className="mb-8 flex items-center gap-4">
                            <span className="h-px w-10 bg-[#c5a46d]" />

                            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#a18454]">
                                Welcome to Enrich
                            </p>
                        </div>

                        <h2 className="font-serif text-4xl leading-[1.15] text-[#24221f] sm:text-5xl lg:text-6xl">
                            More than beauty.
                            <br />
                            <span className="italic text-[#a18454]">
                                A feeling that stays.
                            </span>
                        </h2>

                        <p className="mt-7 max-w-[720px] text-sm leading-8 text-[#77736b]">
                            At Enrich Hair & Beauty, every detail matters. From the first
                            consultation to the finishing touch, our intention is to create
                            a welcoming experience where you can relax, refresh and feel
                            your very best.
                        </p>

                        <Link
                            href="#services"
                            className="mt-8 inline-flex items-center gap-3 border-b border-[#b18d56] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition-colors hover:text-[#a18454]"
                        >
                            Discover Enrich
                            <span aria-hidden="true">↗</span>
                        </Link>

                    </div>
                </div>
            </section>

            {/* Services placeholder section */}
            <section
                id="services"
                className="bg-[#efebe3] px-6 py-24 text-center md:px-12 lg:px-20 lg:py-32"
            >
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#a18454]">
                    The Enrich Experience
                </p>
                <h2 className="mt-5 font-serif text-5xl text-[#24221f] sm:text-6xl">
                    Beauty, thoughtfully curated.
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#77736b]">
                    Explore a considered collection of hair and beauty services,
                    created to help you look and feel your best.
                </p>
                <div className="mx-auto mt-10 h-px w-20 bg-[#c5a46d]" />
                <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#77736b]">
                    Our services will be introduced here
                </p>
            </section>

            {/* Booking CTA placeholder */}
            <section
                id="booking"
                className="bg-[#24221f] px-6 py-24 text-center text-[#f8f6f1] md:px-12 lg:py-28"
            >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#c5a46d]">
                    Your time. Your experience.
                </p>
                <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
                    A little time for yourself goes a long way.
                </h2>
                <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/55">
                    Your next Enrich experience begins with an appointment.
                </p>
                <Link
                    href="#contact"
                    className="mt-9 inline-flex min-h-14 items-center justify-center border border-[#c5a46d] px-9 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dfc79d] transition-all duration-300 hover:bg-[#c5a46d] hover:text-[#171614]"
                >
                    Get in Touch
                </Link>
            </section>

            <section id="gallery" className="sr-only">
                Gallery section coming soon.
            </section>

            <section id="contact" className="sr-only">
                Contact details coming soon.
            </section>
        </>
    );
}
