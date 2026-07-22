import EduCard from '@/components/educard';
import Heading from '@/components/heading';
import Subheading from '@/components/subheading';
import SkillCap from '@/components/skill-cap';

import { companies, institutions } from '@/app/data/data';
import { skills } from '@/app/data/skills';

export const metadata = {
  title: 'About',
  description:
    "Discover Luis Zurro's journey in software development, from his foundational education in Computer Science to his professional experience as a quality enabler and software engineer. Skilled in technologies like Java, JavaScript, Python, and more."
};

export default function About() {
  return (
    <>
      <section>
        <Heading text={'Tech Stack'} />
          {Object.entries(skills).map(([kind, skills], kindIdx) => (
            <div key={kindIdx} className="mt-7 flex w-full flex-wrap gap-4 lg:px-5">
              <Subheading text={kind} />
              <div className="mt-3 flex w-full flex-wrap gap-4 lg:px-5">
                {skills.map((skill, skillIdx) => (
                  <SkillCap key={skillIdx} name={skill} logo={`/images/skills/${skill.toLowerCase().replaceAll(' ', '_')}.png`} />
                ))}
              </div>
            </div>
          ))}
      </section>

      <section>
        <Heading text={'Career'} />

        <div className="mt-3 space-y-4 lg:px-5">
          {companies.map((edu) => (
            <EduCard key={edu.id} {...edu} />
          ))}
        </div>
      </section>

      <section>
        <Heading text={'Education'} />

        <div className="mt-3 space-y-4 lg:px-5">
          {institutions.map((edu) => (
            <EduCard key={edu.id} {...edu} />
          ))}
        </div>
      </section>
    </>
  );
}
