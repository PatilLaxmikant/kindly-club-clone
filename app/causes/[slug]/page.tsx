import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CausesService } from "@/services/causes";

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function CauseDetailPage({ params }: Props) {
    const { slug } = await params;
    const cause = await CausesService.getCauseBySlug(slug);

    if (!cause) {
        notFound();
    }

    const percentage = Math.round((cause.raised / cause.goal) * 100);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <article className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="mb-8">
                            <Link href="/causes" className="text-sm font-semibold leading-6 text-primary hover:text-red-600">
                                ← Back to Causes
                            </Link>
                        </div>

                        <div className="overflow-hidden rounded-2xl bg-gray-100 aspect-video relative mb-10">
                            {cause.imageSrc ? (
                                <Image
                                    src={cause.imageSrc}
                                    alt={cause.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-gray-400">
                                    No Image Available
                                </div>
                            )}
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                            {cause.title}
                        </h1>

                        <div className="bg-gray-50 rounded-2xl p-8 mb-10">
                            <div className="flex justify-between text-base font-semibold text-gray-900 mb-2">
                                <span>₹{cause.raised.toLocaleString()} raised</span>
                                <span>Goal: ₹{cause.goal.toLocaleString()}</span>
                            </div>
                            <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 mb-6">
                                <div
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                            <button className="w-full rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-red-500 transition-colors">
                                Donate Now
                            </button>
                        </div>

                        <div className="prose prose-lg prose-gray max-w-none">
                            <p>{cause.description}</p>
                            {/* In a real app, this would be rich text content */}
                            <p className="mt-4">
                                Your support can make a real difference. Join us in this mission to bring positive change.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}
