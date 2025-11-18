import TechnicalSkills from '../TechnicalSkills';
import { Code2, Wrench, Monitor } from "lucide-react";

export default function TechnicalSkillsExample() {
  return (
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
  );
}
