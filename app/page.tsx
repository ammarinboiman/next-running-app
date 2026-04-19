"use client";
import Image from 'next/image';
import runimg from '@/assets/runimg.png';
import Link from 'next/link';
import Footer from "@/components/Footer";


export default function Page() {

  return (
    <>
      <div className="w-3/5 flex flex-col items-center
                            mx-auto mt-15 shadow-xl p-10 rounded-lg
                            border border-gray-200">

        {/* show app name */}
        <h1 className='text-2xl font-bold mt-4 text-blue-500 '>
          Running APP(Supabase)</h1>
        <h1 className='text-2xl font-bold  text-blue-500'>
          มาวิ่งกันเถอะ!</h1>                      
        {/* show pic */}
        <Image src={runimg} alt="Run Image" width={150} height={150} />

        {/* input source-code */}
        <div className="w-full mt-5">
          <input
            type="text"
            placeholder="Enter your code"
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        {/* button coming in */}
        <Link href="/showallrun" className="w-full mt-5 py-2 bg-blue-500 rounded text-white
                                hover:bg-blue-700 cursor-pointer text-center font-bold">
          เข้าใช้งาน
        </Link>
      </div>
      <Footer/>
    </>
  );
}