import React from "react";
import { motion } from "framer-motion";
import { Award, Users, BookOpen } from "lucide-react";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
  <section className="position-relative text-center text-light py-5 ">
  <motion.h1
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="fw-bold display-4 px-3"
  >
    Discover Life at Fast College of Engineering
  </motion.h1>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.6 }}
    className="lead mt-3 px-3"
  >
    Excellence in Education • Innovation • Tradition
  </motion.p>
</section>


      <div className="container py-5">
        {/* College Overview */}
        <section className="mb-5 row align-items-center">
          <div className="col-md-6">
            <motion.img
              src="/images/Fastuni.png"
              alt="College"
              className="img-fluid rounded shadow-lg w-100"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="h4 fw-bold d-flex align-items-center mb-3">
                <Award className="me-2 text-primary" /> College Overview
              </h2>
              <p className="text-muted">
                <strong>Fast College of Engineering</strong>, located in Karachi
                and affiliated with <strong>ABC University</strong>, is
                recognized nationally for academic excellence, innovation, and a
                vibrant student community.
              </p>
              <p className="text-muted">
                Our modern infrastructure and student-driven initiatives build a
                culture of creativity, leadership, and success.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Departments */}
       <section className="mb-5">
  <h2 className="h4 fw-bold text-center mb-4 d-flex align-items-center justify-content-center">
    <BookOpen className="me-2 text-warning" /> Our Departments
  </h2>
  <div className="row g-4">
    {[
      {
        name: "Computer Science",
        img: "/images/Computer department.jpg",
        desc: "Offers programs in AI, data science, and software engineering, preparing students for cutting-edge careers.",
      },
      {
        name: "Electrical Engineering",
        img: "/images/electrical-engineering.jpg",
        desc: "Focuses on electronics, communication systems, and renewable energy innovations.",
      },
      {
        name: "Mechanical Engineering",
        img: "/images/mechanical.webp",
        desc: "Specializes in robotics, thermal engineering, and industrial design.",
      },
      {
        name: "Civil Engineering",
        img: "/images/Civial.jpg",
        desc: "Covers structural design, urban planning, and sustainable infrastructure development.",
      },
      {
        name: "Business Management",
        img: "/images/Business manegemnet.jpg",
        desc: "Provides strong foundations in finance, marketing, and entrepreneurship.",
      },
      {
        name: "Architecture",
        img: "/images/arcitic.jpg",
        desc: "Encourages creativity in building design with a focus on sustainability and aesthetics.",
      },
    ].map((dept, i) => (
      <motion.div
        key={i}
        className="col-md-4 col-sm-6 col-12"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="card h-100 border-0  text-light shadow-lg rounded-4 overflow-hidden ourbg">
          <img
            src={dept.img}
            className="card-img-top img-fluid"
            alt={dept.name}
            style={{ height: "200px", objectFit: "cover" }}
          />
          <div className="card-body text-center">
            <h5 className="fw-semibold text-warning">{dept.name}</h5>
            <p className="small text-light opacity-75">{dept.desc}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>


        {/* Key Events Timeline */}
      <section className="mb-5 py-5 text-light">
  <h2 className="h4 fw-bold text-center mb-4 text-warning">
    Key Annual Events
  </h2>
  <div className="timeline d-flex flex-column align-items-center">
    {[
      {
        month: "March",
        title: "TechFest",
        type: "Technical",
        desc: "A national-level event showcasing student innovations, coding challenges, and project exhibitions.",
      },
      {
        month: "June",
        title: "Hackathon",
        type: "Technical",
        desc: "A 36-hour coding marathon where students develop real-world software solutions.",
      },
      {
        month: "December",
        title: "Annual Day",
        type: "Cultural",
        desc: "Celebration with cultural performances, awards, and campus-wide participation.",
      },
      {
        month: "February",
        title: "Music Night",
        type: "Cultural",
        desc: "An evening of live music bands and student performances.",
      },
      {
        month: "April",
        title: "Dance Competition",
        type: "Cultural",
        desc: "Inter-college dance performances with contemporary and traditional styles.",
      },
      {
        month: "January",
        title: "Sports Meet",
        type: "Sports",
        desc: "Athletics, cricket, football, and inter-college sports competitions.",
      },
    ].map((event, i) => (
      <motion.div
        key={i}
        className="timeline-item mb-3 p-4 rounded-4 w-100"
        style={{
          maxWidth: "700px",
          background:
            event.type === "Technical"
              ? "rgba(0,123,255,0.15)" // soft blue
              : event.type === "Cultural"
              ? "rgba(255,193,7,0.15)" // soft yellow
              : "rgba(40,167,69,0.15)", // soft green for sports
          borderLeft: "4px solid",
          borderColor:
            event.type === "Technical"
              ? "#0d6efd"
              : event.type === "Cultural"
              ? "#ffc107"
              : "#28a745",
        }}
        initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <strong>{event.month}:</strong> {event.title}{" "}
        <span className="fw-bold">({event.type})</span>
        <p className="mb-0 small opacity-75">{event.desc}</p>
      </motion.div>
    ))}
  </div>
</section>


        {/* Organizing Bodies */}
 <section className="mb-5">
  <h2 className="h4 fw-bold mb-3 d-flex align-items-center">
    <Users className="me-2 text-success" /> Organizing Bodies
  </h2>
  <div className="row g-4">
    {[
      {
        name: "Student Affairs Office",
        desc: "Oversees student welfare, campus policies, and event approvals. It serves as the backbone for maintaining a positive and safe campus environment.",
        image: "/images/studentaffai.jpg",
      },
      {
        name: "Technical Society",
        desc: "Drives hackathons, tech talks, coding competitions, and project exhibitions, empowering students with technical knowledge and innovation skills.",
        image: "/images/technolgoy.png",
      },
      {
        name: "Cultural Club",
        desc: "Manages music nights, drama, arts, and cultural fests, celebrating diversity and creativity within the student community.",
        image: "/images/cultureclub.jpg",
      },
      {
        name: "Sports Committee",
        desc: "Organizes inter-college tournaments, athletics meets, and fitness initiatives, promoting teamwork, discipline, and healthy lifestyles.",
        image: "/images/sports committee.jpg",
      },
    ].map((body, i) => (
      <motion.div
        key={i}
        className="col-md-3 col-sm-6 col-12"
        whileHover={{ y: -8, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 250 }}
      >
        <div className="card border-0 shadow-lg h-100 rounded-3 bg-light ourbg">
          {/* Fixed image at top like standard card image */}
          <img
            src={body.image}
            alt={body.name}
            className="card-img-top img-fluid"
            style={{ height: "200px", objectFit: "cover" }}
          />
          <div className="card-body text-center p-4">
            <h5 className="fw-bold">{body.name}</h5>
            <p className="text-muted small">{body.desc}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>




        {/* Campus Highlights Gallery */}
        <section>
          <h2 className="h4 fw-bold text-center mb-4">Campus Highlights</h2>
          <div className="row g-3">
            {[
              {
                img: "/images/campusimage/19a7329e92aaa4ee0ffeb28b66587d16.webp",
                desc: "Our modern auditorium for seminars & events.",
              },
              {
                img: "/images/campusimage/library.webp",
                desc: "Central library with thousands of resources.",
              },
              {
                img: "/images/campusimage/Woodside_WisconsinDellsCenter-1.jpg",
                desc: "Sports complex for indoor & outdoor activities.",
              },
              {
                img: "/images/campusimage/Elms_MADE_lead.jpg",
                desc: "Student innovation labs and maker spaces.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="col-md-3 col-6 text-center"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <img
                  src={item.img}
                  alt="Campus Highlight"
                  className="img-fluid rounded shadow-sm w-100"
                  style={{ objectFit: "cover", height: "180px" }}
                />
                <p className="small text-muted mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
