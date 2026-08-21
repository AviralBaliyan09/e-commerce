import {
    useState,
} from "react";


function ContactPage() {

    const [
        submitted,
        setSubmitted,
    ] = useState(false);


    const handleSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        setSubmitted(true);

    };


    return (

        <div className="min-h-screen bg-gray-950 px-6 py-12">

            <div className="mx-auto max-w-2xl">

                <div className="mb-8">

                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                        Support
                    </p>

                    <h1 className="mt-2 text-4xl font-black text-white">
                        Contact Us
                    </h1>

                    <p className="mt-3 text-gray-400">
                        Have a question? Send us a message and
                        we'll get back to you.
                    </p>

                </div>


                <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6 sm:p-8">


                    {submitted ? (

                        <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-6 text-center">

                            <div className="text-4xl">
                                ✅
                            </div>

                            <h2 className="mt-3 text-xl font-bold text-white">
                                Message Sent
                            </h2>

                            <p className="mt-2 text-gray-400">
                                Thanks for contacting us.
                                We'll get back to you soon.
                            </p>

                        </div>

                    ) : (

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >


                            {/* Name */}

                            <div>

                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Name
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    required
                                    placeholder="Your name"
                                    className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                                />

                            </div>


                            {/* Email */}

                            <div>

                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                                />

                            </div>


                            {/* Message */}

                            <div>

                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    rows={5}
                                    required
                                    placeholder="How can we help?"
                                    className="w-full resize-none rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                                />

                            </div>


                            <button
                                type="submit"
                                className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-500 active:scale-[0.98]"
                            >
                                Send Message
                            </button>


                        </form>

                    )}

                </div>

            </div>

        </div>

    );

}


export default ContactPage;