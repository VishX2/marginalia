export default function Hero() {
    return (
        <section className="grid items-center gap-10 px-6 py-24 md:px-12 lg:grid-cols-[1fr_2fr_1fr] relative isolate overflow-hidden">
            <div aria-hidden="true" className="flare -z-10" />
        <aside className="border-t border-royal pt-4 text-ash">
            <h2 className="font-display text-2xl text-violet">Science</h2>
            <p>Light from the early universe, released about 380,000 years after the Big Bang, can still be detected.</p>
        </aside>

        <div className="order-first text-center lg:order-none">
            <h1 className="font-display text-5xl font-semibold leading-tight md:text-7xl">
            And God said, Let there be light: and there was light.
            </h1>
            <p className="mt-6 text-lavender">Genesis 1:3, King James Version</p>
        </div>

        <aside className="border-t border-royal pt-4 text-ash">
            <h2 className="font-display text-2xl text-violet">Meaning</h2>
            <p>Order begins with a word. What darkness in your own life is waiting to be named?</p>
        </aside>
        </section>
    );
}