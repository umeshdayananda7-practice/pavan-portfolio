import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Environment, Float } from "@react-three/drei";
import { motion } from "framer-motion";

/* =========================
   3D FLOATING CARD (STABLE)
========================= */
function FloatingCard() {
  const ref = useRef();
  const target = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!ref.current) return;

    ref.current.rotation.x +=
      (target.current.y - ref.current.rotation.x) * 0.08;
    ref.current.rotation.y +=
      (target.current.x - ref.current.rotation.y) * 0.08;
  });

  const onPointerMove = (e) => {
    const x = (e.point.x / 2) * 0.2;
    const y = (e.point.y / 2) * 0.2;
    target.current = { x, y };
  };

  const onPointerOut = () => {
    target.current = { x: 0, y: 0 };
  };

  return (
    <Float speed={1} floatIntensity={0.8} rotationIntensity={0}>
      <mesh
        ref={ref}
        scale={2.2}
        onPointerMove={onPointerMove}
        onPointerOut={onPointerOut}
      >
        <boxGeometry args={[1.9, 2.5, 0.18]} />
        <meshStandardMaterial
          color="#020617"
          metalness={0.75}
          roughness={0.35}
        />
        <Html center>
          <div style={card3d}>
            <div style={glowWrapSmall}>
              <img src="/profile.jpeg" alt="profile" style={avatar3d} />
            </div>
            <h3>Pavan Kumar M</h3>
            <p style={{ color: "#38bdf8", fontSize: 14 }}>
              Aspiring DevOps Engineer
            </p>
          </div>
        </Html>
      </mesh>
    </Float>
  );
}

/* =========================
   SKILL CHIP
========================= */
const Skill = ({ text }) => (
  <motion.div whileHover={{ scale: 1.05 }} style={skill}>
    {text}
  </motion.div>
);

/* =========================
   PROJECT CARD
========================= */
function Project({ title, desc }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} style={project}>
      <h4>{title}</h4>
      <p>{desc}</p>
    </motion.div>
  );
}

/* =========================
   MAIN APP
========================= */
export default function App() {
  return (
    <div style={container}>
      {/* HERO */}
      <motion.div
        style={topProfile}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div style={glowWrap}>
          <img src="/profile.jpeg" alt="profile" style={topAvatar} />
        </div>

        <h1>
          Pavan Kumar <span style={{ color: "#38bdf8" }}>M</span>
        </h1>
        <p style={tagline}>Aspiring DevOps Engineer</p>
      </motion.div>

      {/* CONTENT */}
      <div style={contentWrap}>
        {/* LEFT */}
        <motion.div
          style={left}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p style={summary}>
            Passionate DevOps Engineer with hands-on experience in CI/CD
            pipelines, cloud automation and containerized deployments using AWS,
            Docker, Jenkins and Kubernetes.
          </p>

          <a href="/Pavan_Kumar_Resume.docx" download style={resumeBtn}>
            Download Resume
          </a>

          <h3 style={sectionTitle}>Tech Stack</h3>
          <div style={skillsWrap}>
            {[
              "AWS",
              "Docker",
              "Jenkins",
              "Kubernetes",
              "Ansible",
              "Git",
              "Prometheus",
              "Grafana",
              "Linux",
              "Python",
            ].map((s) => (
              <Skill key={s} text={s} />
            ))}
          </div>

          <h3 style={sectionTitle}>Projects</h3>
          <div style={projects}>
            <Project
              title="Python Package CI/CD"
              desc="Automated CI/CD pipelines using GitHub Actions."
            />
            <Project
              title="AWS Serverless CI/CD"
              desc="CI/CD for AWS Lambda & API Gateway."
            />
            <Project
              title="Driver Drowsiness Detection"
              desc="CNN-based real-time fatigue detection system."
            />
          </div>
        </motion.div>

        {/* RIGHT 3D */}
        <div style={right}>
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[3, 3, 5]} intensity={1.2} />
            <Suspense fallback={null}>
              <FloatingCard />
              <Environment preset="night" />
            </Suspense>
            <OrbitControls enableZoom={false} />
          </Canvas>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={footer}>
        <p style={footerName}>Pavan Kumar M</p>
        <p style={footerRole}>Aspiring DevOps Engineer</p>
        <p style={footerText}>📍 Chittoor, Andhra Pradesh</p>
        <p style={footerText}>📧 pavankreddy2002@gmail.com</p>
        <p style={footerCopy}>
          © {new Date().getFullYear()} Pavan Kumar. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

/* =========================
   STYLES
========================= */
const container = {
  minHeight: "100vh",
  background: "radial-gradient(circle at top,#020617,#000)",
  color: "#fff",
  fontFamily: "Inter, system-ui, sans-serif",
};

const topProfile = {
  textAlign: "center",
  padding: "60px 20px 30px",
};

const topAvatar = {
  width: "140px",
  height: "140px",
  borderRadius: "50%",
  objectFit: "cover",
};

const tagline = {
  color: "#cbd5f5",
  marginTop: "8px",
};

const contentWrap = {
  display: "flex",
  flexWrap: "wrap",
};

const left = {
  flex: "1 1 480px",
  padding: "60px",
};

const right = {
  flex: "1 1 420px",
  height: "520px",
};

const summary = {
  fontSize: "18px",
  color: "#cbd5f5",
  maxWidth: "560px",
};

/* STATIC GLOW */
const glowWrap = {
  padding: "6px",
  borderRadius: "50%",
  background:
    "radial-gradient(circle at top,#38bdf8,#22d3ee,#020617)",
  boxShadow: "0 0 28px rgba(56,189,248,0.55)",
  display: "inline-block",
};

const glowWrapSmall = {
  padding: "5px",
  borderRadius: "50%",
  background:
    "radial-gradient(circle at top,#38bdf8,#22d3ee,#020617)",
  boxShadow: "0 0 18px rgba(56,189,248,0.45)",
};

const sectionTitle = {
  marginTop: "40px",
  fontSize: "22px",
  color: "#38bdf8",
};

const skillsWrap = {
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
  marginTop: "18px",
};

const skill = {
  padding: "10px 16px",
  borderRadius: "14px",
  background: "rgba(56,189,248,0.15)",
  border: "1px solid #38bdf8",
  fontSize: "14px",
};

const projects = {
  marginTop: "18px",
  display: "grid",
  gap: "18px",
};

const project = {
  padding: "18px",
  borderRadius: "16px",
  background: "rgba(2,6,23,0.8)",
  border: "1px solid rgba(255,255,255,0.1)",
};

const resumeBtn = {
  display: "inline-block",
  marginTop: "28px",
  padding: "14px 26px",
  borderRadius: "14px",
  background: "linear-gradient(135deg,#38bdf8,#22d3ee)",
  color: "#020617",
  fontWeight: "bold",
  textDecoration: "none",
};

/* Card */
const card3d = {
  width: "230px",
  height: "300px",
  borderRadius: "20px",
  background: "#020617",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const avatar3d = {
  width: "110px",
  height: "110px",
  borderRadius: "50%",
  objectFit: "cover",
};

/* FOOTER */
const footer = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  padding: "30px 20px",
  textAlign: "center",
  marginTop: "60px",
  background: "#020617",
};

const footerName = {
  fontSize: "18px",
  fontWeight: "600",
};

const footerRole = {
  color: "#38bdf8",
  marginBottom: "6px",
};

const footerText = {
  color: "#94a3b8",
  fontSize: "14px",
};

const footerCopy = {
  marginTop: "12px",
  fontSize: "13px",
  color: "#64748b",
};
