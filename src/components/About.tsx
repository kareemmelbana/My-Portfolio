import { profile } from "@/data/portfolio";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" label="About" title="A little about me.">
      <div className="panel grid gap-6 p-6 sm:p-9 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-lg leading-relaxed">I'm Kareem, a Computer Science student at Mansoura University and a Software Engineer with freelance development experience.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">I'm interested in full-stack development and have built real-world web applications for businesses, from storefronts to interactive customer experiences. I focus on clear interfaces and maintainable code.</p>
        </div>
        <div className="flex flex-col justify-center gap-3 border-border md:border-l md:pl-8">
          <p className="section-label">Education</p>
          <h3 className="text-xl font-semibold">Mansoura University</h3>
          <p className="text-sm text-muted-foreground">Faculty of Computers and Information - Computer Science Department</p>
          <a className="text-sm text-primary hover:underline" href={profile.khamsatReviews} target="_blank" rel="noopener noreferrer">Read client reviews</a>
        </div>
      </div>
    </Section>
  );
}
