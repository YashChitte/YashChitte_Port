import { useEffect } from "react";
import { ProNav } from "@/components/pro/ProNav";
import { ProHero } from "@/components/pro/ProHero";
import { ProAbout } from "@/components/pro/ProAbout";
import { ProExperience } from "@/components/pro/ProExperience";
import { ProProjects } from "@/components/pro/ProProjects";
import { ProSkills } from "@/components/pro/ProSkills";
import { ProContact } from "@/components/pro/ProContact";

const Professional = () => {
  useEffect(() => { document.title = "Yash Chitte | Software and AI Engineer"; window.scrollTo(0, 0); }, []);
  return (
    <div className="theme-pro min-h-screen overflow-x-hidden">
      <ProNav />
      <main>
        <ProHero />
        <ProAbout />
        <ProExperience />
        <ProProjects />
        <ProSkills />
        <ProContact />
      </main>
    </div>
  );
};
export default Professional;
