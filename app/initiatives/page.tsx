import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

const initiatives = [
    {
        title: "Mission 30303",
        description: "30 Days. 30 Schools. 3 Crores. A massive drive to upgrade school infrastructure.",
        status: "Active"
    },
    {
        title: "Project Vidya",
        description: "Providing scholarship support to meritorious students from underprivileged backgrounds.",
        status: "Ongoing"
    },
    {
        title: "Health Camps",
        description: "Regular health checkups and medical support for rural communities.",
        status: "Upcoming"
    }
];

export default function InitiativesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <PageHeader
                title="Our Initiatives"
                description="Explore the ongoing projects that are making a real difference on the ground."
            />

            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {initiatives.map((initiative) => (
                            <div key={initiative.title} className="rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold text-gray-900">{initiative.title}</h3>
                                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                        {initiative.status}
                                    </span>
                                </div>
                                <p className="mt-4 text-gray-600">{initiative.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
