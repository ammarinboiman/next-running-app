import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ตั้งค่า picture เพื่ออนุญาตให้โหลดรูปภาพจากโดเมนที่กำหนด
  images: {
    remotePatterns: [
      // assets มีรูป เเต่ไม่ต้องอนุญาตให้โหลดรูปภาพจากโดเมน เพราะอยู่ใน project เองเเล้ว

  // ----------------------------------------------------------------------------------------

      // อนุญาตให้โหลดรูปภาพจากโดเมนของ Supabase > Storage นี้เป็นตัวอย่าง
      {
        protocol: 'https',
        hostname: 'oygroujbxjttsptgyspj.supabase.co',
        port: '',
        pathname: '/**',
      },
      
      // เพิ่มโดเมนอื่นๆ ที่ต้องการอนุญาตให้โหลดรูปภาพ นี้จาก pixabay.com เป็นตัวอย่าง
      {
        protocol: 'https',
        hostname: '...........',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;