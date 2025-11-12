import Image from "next/image";

export default function Home() {
  return (
   <div>
    <div className="text-[20rem] text-primary animate-pulse">About</div>
    <div className="text-[20rem] hover:scale-110 hover:translate-x-20 transition-all animate-pulse">About</div>
    <div className="border-[2rem] group size-96 m-20 p-5 rounded-[5rem] hover:skew-x-12 border-primary   ">
        <div className="size-20 bg-blue-300 rounded group-hover:translate-x-20 animate-ping"></div>
        <div className="size-20 bg-blue-300 hidden group-hover:block"></div>
        <div className="size-20 bg-blue-300 animate-spin"></div>
    </div>
    <h1 className="[box-shadow:5px_10px_#ccc] m-20 bg-amber-100 text-3xl">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere nulla ex quo. Velit rerum maxime doloribus quis officiis expedita optio incidunt culpa, reiciendis excepturi minus illum, facere ducimus molestias laudantium?</h1>
   </div>
  );
}
