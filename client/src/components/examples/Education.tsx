import Education from '../Education';

export default function EducationExample() {
  return (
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
  );
}
