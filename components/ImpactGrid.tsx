import {
    UserGroupIcon,
    AcademicCapIcon,
    WrenchScrewdriverIcon,
    CheckBadgeIcon
} from '@heroicons/react/24/outline';

const features = [
    {
        name: 'Community & Individual Impact',
        description: 'We encourage individuals to make donations, join communities, and create collective impact through offline activities.',
        icon: UserGroupIcon,
    },
    {
        name: 'Focus on Education',
        description: 'Our primary foundation is to work in the educational sector by providing free education to every child possible.',
        icon: AcademicCapIcon,
    },
    {
        name: 'Modern Tooling',
        description: 'We use modern technology and tools to ensure a seamless, secure, and efficient donation experience.',
        icon: WrenchScrewdriverIcon,
    },
    {
        name: 'Verified Impact',
        description: 'Every cause and beneficiary is verified, ensuring your support reaches real people with real needs.',
        icon: CheckBadgeIcon,
    },
];

export default function ImpactGrid() {
    return (
        <div className="bg-gray-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-primary">Why Kindly?</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Making a positive impact through targeted donations
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        We believe in reaching the most confined places and people/groups across India with verified information.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                        {features.map((feature) => (
                            <div key={feature.name} className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-gray-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                        <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
