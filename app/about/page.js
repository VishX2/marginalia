export const metadata = {
    title: "About | Marginalia",
};

const margins = [
    { name: "Science", text: "What research can and cannot tell us." },
    { name: "Meaning", text: "The questions a story asks of us." },
    { name: "Connections", text: "Echoes between one story and another." },
    { name: "Mystery", text: "Unexplained claims, checked against the evidence." },
];

export default function AboutPage() {
    return (
        <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="font-display text-6xl font-semibold">About Marginalia</h1>

        <p className="mt-6 text-xl leading-relaxed">
            Marginalia reads old biblical stories slowly, then asks questions in the margins.
            Faith, doubt and curiosity are all welcome here.
        </p>

        <dl className="mt-12">
            {margins.map((margin) => (
            <div key={margin.name} className="border-t border-graphite py-6">
                <dt className="font-display text-3xl text-violet">{margin.name}</dt>
                <dd className="mt-2 text-ash">{margin.text}</dd>
            </div>
            ))}
        </dl>
        </main>
    );
}