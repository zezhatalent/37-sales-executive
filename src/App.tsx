import Navbar from './components/Navbar';
import Hero from './Hero';
import BackgroundFx from './components/BackgroundFx';
import { TickerMarquee, AboutSection, Services, StatCounters, MeterSkills, IconSkillTiles, Timeline, Education, Projects, CertGrid, Awards, Hobbies, TestimonialSection, ContactShell, BlogSection, FAQSection, EnhancedTimeline, SkillsDetailedGrid, ContactMethodsGrid, WaveDivider } from './components/Sections';
import { useTheme } from './components/ThemeProvider';
import { content } from './content';

export default function App() {
  const { theme } = useTheme();
  return (
    <div className="relative min-h-screen">
      <BackgroundFx />
      <Navbar content={content} />
      <Hero />
      <TickerMarquee items={content.ticker ?? [content.role, content.tagline]} />
      <AboutSection content={content} />
      <WaveDivider />
      <Services content={content} />
      <WaveDivider color={theme.surface} />
      <StatCounters content={content} />
      <WaveDivider />
      <MeterSkills content={content} />
      <WaveDivider color={theme.surface} />
      <IconSkillTiles content={content} />
      <SkillsDetailedGrid content={content} />
      <WaveDivider />
      <EnhancedTimeline content={content} />
      <WaveDivider color={theme.surface} />
      <Timeline content={content} />
      <WaveDivider />
      <Education content={content} />
      <WaveDivider color={theme.surface} />
      <Projects content={content} />
      <CertGrid content={content} />
      <WaveDivider />
      <Awards content={content} />
      <WaveDivider color={theme.surface} />
      <Hobbies content={content} />
      <BlogSection content={content} />
      <WaveDivider />
      <FAQSection content={content} />
      <WaveDivider color={theme.surface} />
      <TestimonialSection content={content} />
      <ContactMethodsGrid content={content} />
      <ContactShell content={content} />
    </div>
  );
}
