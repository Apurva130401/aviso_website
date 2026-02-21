export default async function TestPge() {
    // Artificial 3-second delay to show the loading state
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return (
        <div className="min-h-screen py-32 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl font-bold tracking-tight text-glow mb-4">
                Loading Complete!
            </h1>
            <p className="text-zinc-400 max-w-xl mx-auto">
                You should have just seen the glowing AVISO loading screen for 3 seconds before this page rendered. In production, this happens automatically when waiting for a database query or API call to finish!
            </p>
        </div>
    );
}
