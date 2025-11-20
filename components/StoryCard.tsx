import Image from 'next/image';
import Link from 'next/link';

interface StoryCardProps {
    title: string;
    description: string;
    imageSrc?: string;
    raised?: string;
    goal?: string;
    ctaText?: string;
    ctaLink?: string;
}

export default function StoryCard({
    title,
    description,
    imageSrc,
    raised,
    goal,
    ctaText = "Donate Now",
    ctaLink = "#"
}: StoryCardProps) {
    return (
        <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:shadow-xl">
            <div className="relative h-64 w-full overflow-hidden bg-gray-200">
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                        <span>Image Placeholder</span>
                    </div>
                )}
            </div>
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {title}
                </h3>
                <p className="mt-3 flex-1 text-base text-gray-600 line-clamp-3">
                    {description}
                </p>

                {(raised && goal) && (
                    <div className="mt-6">
                        <div className="mb-2 flex justify-between text-sm font-medium">
                            <span className="text-primary">{raised} raised</span>
                            <span className="text-gray-500">of {goal}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                            <div className="h-full bg-primary" style={{ width: '40%' }}></div>
                        </div>
                    </div>
                )}

                <div className="mt-6">
                    <Link
                        href={ctaLink}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
                    >
                        {ctaText}
                    </Link>
                </div>
            </div>
        </div>
    );
}
