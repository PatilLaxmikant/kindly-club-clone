import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <PageHeader
                title="About Us"
                description="We are a community of changemakers dedicated to transforming lives through education and targeted support."
            />

            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
                        <div>
                            <h3 className="text-3xl font-bold tracking-tight text-gray-900">Our Mission</h3>
                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                To bridge the gap between those who want to help and those who need it most. We focus on education, healthcare, and community development to create sustainable change.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold tracking-tight text-gray-900">Our Vision</h3>
                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                A world where every child has access to quality education and every individual has the opportunity to thrive, regardless of their background.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
