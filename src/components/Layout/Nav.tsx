
import Link from "next/link";


export default function Navbar() {

    return (
        <nav className="w-full bg-gray-800 text-white px-25 py-4 shadow-md">
            <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                    <Link href='/'>Create.Read.Update.Delete</Link>
                </div>

                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl shadow transition">
                    <Link href={'/add'}>
                    + Add
                    </Link>
                </button>
            </div>
        </nav>
    );
}