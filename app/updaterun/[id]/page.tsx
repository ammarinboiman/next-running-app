"use client";

import Image from "next/image";
import runimg from "@/assets/runimg.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/services/supabaseClient";
import Swal from "sweetalert2";
import { useRouter,useParams  } from "next/navigation";
import Footer from "@/components/Footer";
import { error } from "console";

export default function Page() {
  const router = useRouter(); // สร้างตัวแปรสำหรับใช้ในการนำทางหน้า
  const { id } = useParams(); // ดึง id ของงานที่ต้องการแก้ไข

  //สร้าง state เพื่อเก็บข้อมูลที่ป้อน และเลือก
  const [rundate, setRunDate] = useState("");
  const [runlocation, setRunLocation] = useState("");
  const [rundistance, setRunDistance] = useState("");
  const [runtime, setRunTime] = useState("");
  const [runimageurl, setRunImageUrl] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  //ดึงข้อมูลเดิมมาแสดงในฟอร์ม จาก id ที่ส่งมาจากหน้าแสดงข้อมูลทั้งหมด
  useEffect(() => {
    const fetchRunning = async () => {
      const { data, error } = await supabase
        .from("running_tb")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching running:", error);
        return;
      }

      if (data) {
        setRunDate(data.run_date);
        setRunLocation(data.run_location);
        setRunDistance(data.run_distance);
        setRunTime(data.run_time);
        setRunImageUrl(data.run_image_url);
      }
    };

    fetchRunning();
  }, []);

  //ฟังก์ชันสำหรับบันทึกข้อมูล
  const handleSaveClick = async () => {
    // Validate ข้อมูลที่ป้อนและเลือก
    if (rundate.trim() === "" || runlocation.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูลให้ครบถ้วน",
        text: "โปรดป้อน Date, Location, Distance และ Time และเลือกภาพก่อนบันทึก",
      });
      return;
    }
    // อัปโหลดรูปภาพไปยัง Supabase Storage ถ้ามีการเลือกภาพ และได้ URL ของภาพกลับมา
    let image_url = ""; //ตัวแปรสำหรับเก็บ URL ของภาพที่อัปโหลด
    if (selectedImage) {
      const { data, error: uploadError } = await supabase.storage
        .from("running_bk")
        .upload(`${Date.now()}_${selectedImage.name}`, selectedImage);

      if (uploadError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการอัปโหลดภาพ",
          text: uploadError.message,
        });
        return;
      }

      // ดึง URL ของภาพที่อัปโหลดมาใช้ในการบันทึกข้อมูล
      const { data: urlData } = supabase.storage
        .from("running_bk")
        .getPublicUrl(data.path);

      image_url = urlData.publicUrl;

      // บันทึกข้อมูลลงใน Supabase Database
      const { error: insertError } = await supabase
        .from("running_tb")
        .update({
          run_date: rundate,
          run_location: runlocation,
          run_distance: rundistance,
          run_time: runtime,
          run_image_url: image_url,
        })
        .eq("id", id);

      if (insertError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการบันทึกแก้ไขข้อมูล",
          text: insertError.message,
        });
        return;
      }

      // แสดง SweetAlert2 เพื่อแจ้งผลการบันทึกข้อมูล
      Swal.fire({
        icon: "success",
        title: "บันทึกข้อมูลสำเร็จ",
        text: "ข้อมูลได้ถูกบันทึกแก้ไขเรียบร้อยแล้ว",
      });
    }else{
        // บันทึกข้อมูลลงใน Supabase Database
      const { error: insertError } = await supabase
        .from("running_tb")
        .update({
          run_date: rundate,
          run_location: runlocation,
          run_distance: rundistance,
          run_time: runtime,
          run_image_url: runimageurl,
        })
        .eq("id", id);

      if (insertError) {
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดในการบันทึกแก้ไขข้อมูล",
          text: insertError.message,
        });
        return;
      }

      // แสดง SweetAlert2 เพื่อแจ้งผลการบันทึกข้อมูล
      Swal.fire({
        icon: "success",
        title: "บันทึกข้อมูลสำเร็จ",
        text: "ข้อมูลได้ถูกบันทึกแก้ไขเรียบร้อยแล้ว",
      });

    }

    // ย้อนกลับไปหน้าแสดงข้อมูลทั้งหมด
    router.push("/showallrun");
  };

  //ฟังก์ชันสำหรับล้างข้อมูล
//   const handleClearClick = () => {
//     setRunDate("");
//     setRunLocation("");
//     setRunDistance("");
//     setRunTime("");
//     setImageUrl("");
//     setSelectedImage(null);
//   };

  return (
    <>
      <div className="w-4/5 flex flex-col items-center
                            mx-auto mt-10  shadow-xl pr- rounded-lg
                            border border-gray-200">
        {/* แสดงรูปภาพ */}
        <Image src={runimg} alt="runimg" width={150} height={150} />

        {/* แสดงชื่อแอปฯ */}
        <h1 className="text-2xl font-bold mt-4 text-blue-500">
          Running APP(Supabase)
        </h1>
        <h1 className="text-2xl font-bold  text-blue-500">วิ่งกันเถอะ(เเก้ไข)</h1>

        {/* ส่วนของการป้อนข้อมูล ้เลือกข้อมูล ปุ่มบันทึกข้อมูล และล้างข้อมูล */}
        <div className="w-4/6 mt-5 border p-10 rounded shadow-lg flex flex-col">

          {/* ป้อน วันที่ */}
          <h1 className="text-lg font-bold mb-2">วันที่</h1>
          <input
            value={rundate}
            onChange={(e) => setRunDate(e.target.value)}
            placeholder="เช่น 10 เมษายน 2569 / 10 กันยายน 2570"
            type="text"
            className="p-2 border rounded"
          />

          {/* ป้อนสถานที่ */}
          <h1 className="text-lg font-bold mb-2 mt-4">สถานที่วิ่ง</h1>
          <input
            value={runlocation}
            onChange={(e) => setRunLocation(e.target.value)}
            placeholder="เช่น สวนสาธารณะ, ริมทะเล, ภูเขา ฯลฯ"
            className="p-2 border rounded"
          />

          {/* ป้อนระยะทาง */}
          <h1 className="text-lg font-bold mb-2 mt-4">ระยะทางที่วิ่ง(เมตร)</h1>
          <input
            value={rundistance}
            onChange={(e) => setRunDistance(e.target.value)}
            type="text"
            placeholder="เช่น 2000 , 5000"
            className="p-2 border rounded"
          />

          {/* ป้อนเวลา */}
          <h1 className="text-lg font-bold mb-2 mt-4">เวลาที่ใช้ในการวิ่ง(นาที)</h1>
          <input
            value={runtime}
            onChange={(e) => setRunTime(e.target.value)}
            placeholder="เช่น 30 , 45"
            type="text"
            className="p-2 border rounded"
          />

          {/* เลือกรูปภาพ */}
          <h1 className="text-lg font-bold mb-2 mt-4">Image</h1>
          <input
            id="selectimage"
            type="file"
            accept="image/*"
            className="p-2 border rounded hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setSelectedImage(e.target.files[0]);
                setRunImageUrl(URL.createObjectURL(e.target.files[0]));
              }
            }}
          />
          <label
            htmlFor="selectimage"
            className="p-2 border rounded cursor-pointer w-30 bg-blue-500 text-white text-center"
          >
            เลือกรูปภาพ
          </label>
          {/* แสดงรูปภาพที่เลือก */}
          {runimageurl && (
            <div className="mt-4">
              <h2 className="text-lg font-bold mb-2">รูปภาพที่เลือก</h2>
              <Image
                src={runimageurl}
                alt="Selected Image"
                width={200}
                height={200}
              />
            </div>
          )}

          {/* ปุ่มบันทึกข้อมูล */}
          <button
            className="p-2 bg-blue-500 text-white rounded mt-7 cursor-pointer"
            onClick={handleSaveClick}
          >
            บันทึกข้อมูล
          </button>

          {/* ปุ่มล้างข้อมูล */}
          {/* <button
            className="p-2 bg-red-500 text-white rounded mt-2 cursor-pointer"
            onClick={handleClearClick}
          >
            ล้างข้อมูล
          </button> */}
        </div>

        {/* ลิงค์ไปกลับไปหน้าแสดงข้อมูลทั้งหมด */}
        <Link href="/showallrun" className="mt-10 mb-10 text-green-500">
          กลับไปหน้าแสดงข้อมูล
        </Link>
      </div>
      <div className="mb-10">
        <Footer/>
      </div>
        
      
    </>
  );
}