import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <div className="fade-in">

      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h2 style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
          <GraduationCap size={32} />
          ประวัติการศึกษา
        </h2>

        <p style={{ color: "var(--text-secondary)" }}>
          My educational background
        </p>
      </div>

      <div className="glass-card" style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
        
        <h3>ประกาศนียบัตรวิชาชีพ (ปวช.)ประสบการณ์ฝึกงาน</h3>
        <p>สาขาเทคนิคคอมพิวเตอร์</p>
        <p>วิทยาลัยเทคนิคสุพรรณบุรี</p>
        <p>จบการศึกษาปี 2021</p>

        <hr style={{ margin: "1.5rem 0" }} />

        <h3>ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</h3>
        <p>สาขาคอมพิวเตอร์ฮาร์แวร์</p>
        <p>วิทยาลัยเทคนิคสุพรรณบุรี</p>
        <p>จบการศึกษาปี 2023</p>

      </div>

    </div>
  );
}