"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import StoryCard from "@/components/StoryCard";
import { Cause } from "@/types";

export default function CausesPage() {
    const [causes, setCauses] = useState<Cause[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCauses = async () => {
            try {
                const response = await fetch("/api/causes");
                if (response.ok) {
                    const data = await response.json();
                    setCauses(data);
                }
            } catch (error) {
                console.error("Failed to fetch causes:", error);
                // Fallback for demo if API fails (e.g. during build time or if server not ready)
                setCauses([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCauses();
    }, []);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <PageHeader
                title="Our Causes"
                description="Support the initiatives that matter most. Every contribution creates a ripple of change."
            />

            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-3">
                            {causes.map((cause) => (
                                <StoryCard
                                    key={cause.id}
                                    title={cause.title}
                                    description={cause.description}
                                    imageSrc={cause.imageSrc}
                                    raised={`₹${cause.raised.toLocaleString()}`}
                                    goal={`₹${cause.goal.toLocaleString()}`}
                                    ctaLink={`/causes/${cause.slug}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
