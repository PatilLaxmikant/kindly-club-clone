export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gray-50 py-20 sm:py-32">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                        Mission 30303 is <span className="text-primary">LIVE</span>
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        30 Days. 30 Schools. 3 Crores. Join us in transforming lives and building a better future for children across India.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="#causes"
                            className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all hover:scale-105"
                        >
                            Explore Fundraisers
                        </a>
                        <a href="/about" className="text-sm font-semibold leading-6 text-gray-900 hover:text-primary transition-colors">
                            Learn more <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
