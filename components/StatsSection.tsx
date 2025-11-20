export default function StatsSection() {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Transparency in Data & Numbers
                        </h2>
                        <p className="mt-4 text-lg leading-8 text-gray-600">
                            We take 5% charges on every transaction as platform fees and for maintaining Kindly-led schools. All data and numbers are open and transparent.
                        </p>
                    </div>
                    <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col bg-gray-400/5 p-8">
                            <dt className="text-sm font-semibold leading-6 text-gray-600">Total Donations</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">₹3 Cr+</dd>
                        </div>
                        <div className="flex flex-col bg-gray-400/5 p-8">
                            <dt className="text-sm font-semibold leading-6 text-gray-600">Schools Impacted</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">30</dd>
                        </div>
                        <div className="flex flex-col bg-gray-400/5 p-8">
                            <dt className="text-sm font-semibold leading-6 text-gray-600">Students Helped</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">10k+</dd>
                        </div>
                        <div className="flex flex-col bg-gray-400/5 p-8">
                            <dt className="text-sm font-semibold leading-6 text-gray-600">Platform Fee</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">5%</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
