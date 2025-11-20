import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <PageHeader
                title="Contact Us"
                description="Have questions? We'd love to hear from you."
            />

            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
                        <div>
                            <h3 className="text-2xl font-bold tracking-tight text-gray-900">Get in touch</h3>
                            <p className="mt-4 text-lg text-gray-600">
                                Fill out the form and our team will get back to you as soon as possible.
                            </p>

                            <dl className="mt-8 space-y-6 text-base text-gray-600">
                                <div className="flex gap-x-4">
                                    <dt className="flex-none">
                                        <span className="sr-only">Address</span>
                                        📍
                                    </dt>
                                    <dd>
                                        Om Sainath Co-Op Hsg Society Ltd<br />
                                        Flat No. 1:3, Building No A-4<br />
                                        Sector 10, Kalamboli<br />
                                        Navi Mumbai, Maharashtra 410218
                                    </dd>
                                </div>
                                <div className="flex gap-x-4">
                                    <dt className="flex-none">
                                        <span className="sr-only">Email</span>
                                        ✉️
                                    </dt>
                                    <dd>
                                        <a className="hover:text-gray-900" href="mailto:contact@kindly.club">
                                            contact@kindly.club
                                        </a>
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
