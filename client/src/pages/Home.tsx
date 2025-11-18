import Hero from "@/components/Hero";
import Education from "@/components/Education";
import TechnicalSkills from "@/components/TechnicalSkills";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import { Code2, Wrench, Monitor } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Hero
        name="Xander Castillo"
        title="Computer Science Student | Cybersecurity Track"
        location="San Antonio, TX"
        phone="718.501.3321"
        email="Xancast06@gmail.com"
      />

      <Education
        degree="Bachelor of Science - Computer Science Cybersecurity Track | Minor – Math"
        school="St. Mary's University"
        location="San Antonio, Texas"
        graduationDate="May 2028"
        gpa="3.5/4.0"
        honors={["Dean's List (Fall 2025)"]}
        relevantCourses={[
          "Introduction to C programming",
          "Data Structures",
          "Algorithms",
          "Object-Oriented Programming"
        ]}
        futureCourses={[
          "Files and Database",
          "System Analysis and Design",
          "Computer Networks",
          "Cloud Computing Security",
          "Computer Security and Privacy",
          "Cryptography Principles and Practice",
          "Cyber Security Risk Management"
        ]}
      />

      <TechnicalSkills
        categories={[
          {
            title: "Languages",
            icon: Code2,
            skills: ["C", "C++", "Java", "HTML", "CSS", "Python", "PowerShell"]
          },
          {
            title: "Software",
            icon: Wrench,
            skills: ["Wireshark", "Visual Studio", "JCreator", "JetBrains", "VMware"]
          },
          {
            title: "Operating Systems",
            icon: Monitor,
            skills: ["Kali Linux", "Ubuntu", "Windows 10", "Windows 11"]
          }
        ]}
      />

      <Experience
        sectionTitle="Volunteer Experience"
        icon="volunteer"
        items={[
          {
            title: "Rocket League Esports Assistant Coach",
            organization: "Robert G. Cole High School Esports Program",
            location: "San Antonio, TX",
            dateRange: "August 2024-Present",
            responsibilities: [
              "Leading and teaching strategies and gameplay to rocket league esports players",
              "Assisting with technical difficulties within the competitive LAN center",
              "Managing Esports Rocket League"
            ]
          }
        ]}
      />

      <Experience
        sectionTitle="Leadership Experience"
        icon="leadership"
        items={[
          {
            title: "Rocket League Team Captain",
            organization: "Robert G. Cole High School Esports Program",
            location: "San Antonio, TX",
            dateRange: "August 2022-2024",
            responsibilities: [
              "Network with other team managers to schedule scrimmages and monitor the course of official matches",
              "Collaborate other managers within the program ensure a smooth and organized official competition match and effectively schedule events",
              "Manage and organize the schedules of 4 team members to effectively organize practices and scrimmages",
              "Act as the point of contact for the team and oversee all communications with other collegiate teams"
            ]
          }
        ]}
      />

      <Footer />
    </div>
  );
}
