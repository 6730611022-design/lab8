1. โครงสร้างไฟล์ในระบบ (System Architecture)
แอปพลิเคชันนี้ใช้สถาปัตยกรรมแบบแยกส่วน เพื่อให้ง่ายต่อการบำรุงรักษา:

app.js: ไฟล์ศูนย์กลางสำหรับ Start Server และจัดการ Middleware ทั้งหมด

db.js: ส่วนจัดเก็บ Configuration สำหรับการเชื่อมต่อฐานข้อมูล MySQL

routes/productRoutes.js: ตัวจัดการเส้นทาง (Routing) แยกตามการทำงาน

controllers/productController.js: ส่วนประมวลผล Logic หลัก และจัดการการอัปโหลดไฟล์

models/productModel.js: ส่วนจัดการคำสั่ง SQL สำหรับติดต่อกับ Database

package.json: ไฟล์ระบุรายการ Library ที่จำเป็นต้องใช้ในระบบ

2. ขั้นตอนการเตรียมระบบ (System Setup)
2.1 การเตรียมฐานข้อมูล (MySQL)
ผู้พัฒนาได้ออกแบบฐานข้อมูลไว้บน MySQL (แนะนำให้ใช้ผ่าน XAMPP) โดยต้องสร้าง Database ชื่อ supermarket_db และรันคำสั่ง SQL ต่อไปนี้เพื่อสร้างตารางเก็บข้อมูล:

SQL
CREATE DATABASE supermarket_db;
USE supermarket_db;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL,
  image VARCHAR(255)
);
2.2 การเชื่อมต่อฐานข้อมูล
สามารถตรวจสอบหรือแก้ไขข้อมูลการเข้ารหัส Database ได้ที่ไฟล์ db.js (ปัจจุบันตั้งค่าไว้สำหรับ User: root แบบไม่มี Password)

2.3 การติดตั้ง Library และการเริ่มต้นรันระบบ
ก่อนใช้งานครั้งแรก ต้องติดตั้ง Dependencies โดยใช้คำสั่ง:
npm install หรือ npm install express ejs mysql2 multer body-parser method-override

จากนั้นเริ่มต้นการทำงานของ Server ด้วยคำสั่ง:
npm start

3. รายละเอียดการทำงานของระบบ
การแสดงผล: ระบบจะทำงานผ่านเบราว์เซอร์ที่พอร์ต 3000 (http://localhost:3000)

การจัดการไฟล์: รูปภาพสินค้าที่ผู้ใช้อัปโหลดจะถูกจัดเก็บโดยอัตโนมัติใน Path: /public/uploads/

ฟังก์ชันหลัก: ผู้ใช้สามารถบริหารจัดการข้อมูลผ่าน Interface ของเว็บไซต์ได้ทันที โดยข้อมูลจะถูกซิงค์กับฐานข้อมูล MySQL แบบ Real-time


 ผู้จัดทำ
ชื่อ: นางสาว สิรภัทร นวลแก้ว
รหัสนักศึกษา: 6730611022