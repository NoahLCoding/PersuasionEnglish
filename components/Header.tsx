export function Header() {
    return (
        <div className="w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex bg-amber-50">
            <nav>
                <h1 className="text-xl font-bold">My Website</h1>
                <ul className="flex space-x-4">
                    <li><a href="/" className="hover:underline">Home</a></li>
                    <li><a href="/about" className="hover:underline">About</a></li>
                    <li><a href="/contact" className="hover:underline">Contact</a></li>
                </ul>
            </nav>
        </div>
    );
}