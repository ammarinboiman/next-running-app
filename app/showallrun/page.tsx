"use client";
 
import Image from "next/image";
import runimg from "@/assets/runimg.png";
import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase } from "@/services/supabaseClient";
import Swal from "sweetalert2";
import Footer from "@/components/Footer";

 
// สร้างชนิดข้อมูลใหม่ที่ล้อกับข้อมูลที่เก็บใน Supabase
interface Running {
  id: string;
  created_at: string;
  run_date: string;
  run_location: string;
  run_distance: number;
  run_time: number;
  run_image_url: string;
}
 
export default function Page() {
  //สร้าง state เพื่อเก็บข้อมูลที่ดึงมาจาก Supabase
  const [running, setRunning] = useState<Running[]>([]);
 
  useEffect(() => {
    // ฟังก์ชันสำหรับดึงข้อมูลจาก Supabase
    const fetchRunning = async () => {
      //ดึงข้อมูล
      const { data, error: fetchError } = await supabase
        .from("running_tb")
        .select("*")
        .order("created_at", { ascending: false });
      // ตรวจสอบว่ามี error หรือไม่
      if (fetchError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการดึงข้อมูล",
          text: fetchError.message,
        });
        return;
      }
 
      // ถ้าไม่มี error ให้เก็บข้อมูลที่ดึงมาใน state
      setRunning(data as Running[]);
    };
 
    // เรียกใช้ฟังก์ชันดึงข้อมูลให้ทำงาน
    fetchRunning();
  }, []);
 
  //ฟังก์ชันสำหรับลบข้อมูล
  const handleDeleteClick = async (id: string, image_url: string) => {
    // แสดง SweetAlert2 เพื่อยืนยันการลบ
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่ที่จะลบ?",
      text: "คุณจะไม่สามารถกู้คืนข้อมูลนี้ได้!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "OK",
      cancelButtonText: "CANCEL",
    });
 
    // ถ้าผู้ใช้ยืนยันการลบ
    if (result.isConfirmed) {
      // ลบข้อมูลออกจาก Table ใน Supabase ------------
      const { error: deleteError } = await supabase
        .from("running_tb")
        .delete()
        .eq("id", id);
 
      // ตรวจสอบว่ามี error หรือไม่
      if (deleteError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการลบข้อมูล",
          text: deleteError.message,
        });
        return;
      }
 
      // ลบรูปภาพออกจาก Supabase Storage -----------
      const image_name = image_url.split("/").pop() || "";
 
      const { error: storageError } = await supabase.storage
        .from("running_bk")
        .remove([image_name]);
 
      // ตรวจสอบว่ามี error หรือไม่
      if (storageError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการลบรูปภาพ",
          text: storageError.message,
        });
        return;
      }
 
      // ถ้าลบข้อมูลสําเร็จ แสดง SweetAlert2 แจ้งเตือน
      Swal.fire({
        icon: "success",
        title: "ลบข้อมูลสําเร็จ",
        text: "ข้อมูลของคุณถูกลบเรียบร้อยแล้ว",
      });
 
      // อัปเดต state เพื่อให้ UI แสดงข้อมูลที่ถูกลบออกไป
      setRunning((prevRunning) => prevRunning.filter((run) => run.id !== id));
    }
  };
 
  return (
    <>
      <div className="w-4/5 flex flex-col items-center
                            mx-auto mt-10 shadow-xl pr- rounded-lg
                            border border-gray-200">                      
        {/* show pic */}
        <Image src={runimg} alt="Run Image" width={100} height={100} className="mt-2" />
        {/* show app name */}
        <h1 className='text-2xl font-bold mt-4 text-blue-500 '>
          Running APP(Supabase)</h1>
        <h1 className='text-2xl font-bold  text-blue-500'>
          มาวิ่งกันเถอะ!</h1>
        {/* ปุ่มเพิ่ม */}
        <div className="w-4/5 flex justify-end mt-5">
          <Link
            href="/addrun"
            className="w-30 py-1 bg-blue-500 text-center text-white rounded "
          >
            เพิ่มการวิ่ง
          </Link>
        </div>
 
        {/* แสดงข้อมูลทั้งหมดจาก Supabase */}
        <div className="w-4/5 mt-5 text-center">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-300 font-bold">
                <th className="border py-2">รูป</th>
                <th className="border py-2">วันที่วิ่ง</th>
                <th className="border py-2">สถานที่วิ่ง</th>
                <th className="border py-2">ระยะทางที่วิ่ง(เมตร)</th>
                <th className="border py-2">เวลาที่ใช้ในการวิ่ง(นาที)</th>
                <th className="border py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {running.map((run) => (
                <tr key={run.id}>
                  <td className="border py-2 px-2">
                    <Image
                      src={run.run_image_url}
                      alt="run image"
                      width={100}
                      height={100}
                      className="object-cover mx-auto"
                    />
                  </td>
                  <td className="border py-2 px-2">{run.run_date}</td>
                  <td className="border py-2 px-2">{run.run_location}</td>
                  <td className="border py-2 px-2">{run.run_distance}</td>
                  <td className="border py-2 px-2">{run.run_time}</td>

                  <td className="border py-2 px-2 text-center font-bold">
                    <Link
                      href={`/updaterun/${run.id}`}
                      className="text-blue-500"
                    >
                      [แก้ไข]
                    </Link>{" "}
                     {" "}
                    <button
                      className="text-red-500 cursor-pointer font-bold"
                      onClick={() => handleDeleteClick(run.id, run.run_image_url)}
                    >
                      [ลบ]
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
 
        {/* ลิงค์ออกจากการทำงานไปหน้าแรก */}
        <Link href="/" className="mt-5 text-blue-500 mb-10">
          ออกจากการใช้งาน
        </Link>
      </div>
            <Footer/>
    </>
  );
}