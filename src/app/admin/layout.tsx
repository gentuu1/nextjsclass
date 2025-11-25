import Link from "next/link"

export default function AdminLayout ({
    children,
}:Readonly<{
    children: React.ReactNode
}>){
    return (
        <div className="flex h-screen">
            <div className="w-40 bg-blue-900 text-white h-full overflow-auto flex flex-col gap-2 p-4">
                Sidenav here

            <Link className="hover:text-gray-400 transition" href={'/admin'}>Admin</Link>
            <Link className="hover:text-gray-400 transition" href={'/admin/dashboard'}>Dashboard</Link>
            <Link className="hover:text-gray-400 transition" href={'/admin/products'}>products</Link>
                <Link className="hover:text-gray-400 transition" href={'/admin/newproduct'}>New product</Link>
                <Link className="hover:text-gray-400 transition" href={'/admin/new-client-product'}>New client product</Link>
                <Link className="hover:text-gray-400 transition" href={'/admin/profile'}>profile</Link>

            </div>
            {children}
        </div>
    )
}