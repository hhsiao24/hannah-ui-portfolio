import { useEffect, useRef, useState } from 'react';
import { HashLink } from 'react-router-hash-link';
import { Box, Button, Container, Image, List, Stack, Text, Title } from '@mantine/core';
import demo from '@/assets/learning-pathways/final-prototype.gif';
import midFidelityGoal from '@/assets/learning-pathways/mid-fidelity-goal.png';
import midFidelityPath from '@/assets/learning-pathways/mid-fidelity-path.png';
import preview from '@/assets/learning-pathways/project-preview.png';
import sketches from '@/assets/learning-pathways/sketches.png';
import wireframes from '@/assets/learning-pathways/wireframes.png';
import classes from './LearningPathways.module.css';

export function LearningPathwaysPage() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'W3Schools Redesign | Hannah Hsiao';
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <Box component="article" className={classes.page}>
      <Container size={920}>
        <Button component={HashLink} to="/#projects" variant="subtle" px={0} mb="xl">
          ← Back to Projects
        </Button>
        <header className={classes.intro}>
          <Title ref={heading} tabIndex={-1} className={classes.title}>
            W3Schools Redesign
          </Title>
          <Text size="lg">
            I designed the motivation feature for a group project exploring how first-year CS
            students could build their first website with W3Schools.
          </Text>
        </header>
        <Stack gap="xl">
          <section className={classes.section} aria-labelledby="background">
            <Title id="background" order={2}>
              Background &amp; Pain Points
            </Title>
            <Text>
              W3Schools is commonly used as a quick reference for looking up programming syntax or
              brushing up on how a specific command works. However, our target user, a first-year CS
              student who is trying to learn how to build their first website, may not find
              W3Schools as helpful for achieving that goal. This is because W3Schools lacks targeted
              learning pathways that provide clear guidance on how to build a complete project.
              Instead, beginners are presented with a large amount of information at once, making it
              difficult to figure out what they need to learn, in what order, and how to piece
              everything together into a cohesive project.
            </Text>
            <Text>
              When the information is scattered and students cannot clearly see how what they are
              learning relates to their personal goals, it becomes difficult to stay motivated and
              continue learning new concepts. As such, I decided to focus my component on increasing
              student motivation throughout the learning process. Based on what I learned from the
              challenges lecture, I wanted to target both intrinsic and extrinsic motivation. My
              goal was to help students stay motivated by working towards something they are
              personally interested in while also providing a sense of accomplishment through
              visible progress, milestones, and rewards.
            </Text>
          </section>
          <section className={classes.section} aria-labelledby="research">
            <Title id="research" order={2}>
              UX Research
            </Title>
            <Text>
              For our initial contextual inquiry, we wanted to better understand how students learn
              programming through W3Schools and what difficulties they experience throughout the
              learning process. We focused on understanding how students navigate the tutorials,
              apply what they learn, track their progress, and stay motivated. After gathering our
              findings, we created an affinity diagram to group similar observations and identify
              common issues across the learning experience.
            </Text>
            <Text>
              Through our affinity diagramming process, we identified several key limitations,
              including low motivation from repetitive tutorials, unclear learning pathways,
              information overload for beginners, difficulty applying concepts to real-world
              projects, a lack of feedback, and limited opportunities for peer collaboration. I
              decided to focus specifically on motivation because many of these issues could
              contribute to students losing interest in learning programming. For example, students
              may struggle to stay motivated if they do not understand how the individual tutorials
              relate to something they actually want to build or if they cannot recognize the
              progress they are making.
            </Text>
            <Text>
              These findings led me to explore the idea of personalized, project-based learning
              pathways. I wanted students to have a clear goal from the beginning and be able to see
              how each tutorial brings them closer to completing that goal. I also wanted to
              incorporate progress tracking, smaller milestones, and rewards to help students
              recognize their accomplishments and stay motivated throughout the learning process.
            </Text>
          </section>
          <section className={classes.section} aria-labelledby="inspirations">
            <Title id="inspirations" order={2}>
              Design Inspirations
            </Title>
            <Text>
              My feature was primarily inspired by Dewey's perspective on learning. Dewey emphasized
              the idea of learning by doing, encouraging students to actively apply their knowledge
              through hands-on projects, collaboration, and reflection rather than simply memorizing
              information. As such, my feature introduces a project-based learning pathway that
              allows users to choose a project they are personally interested in and provides them
              with guidance on how to achieve that goal. Rather than just going through individual
              tutorials, students are able to immediately apply the concepts they learn to an actual
              project. This also targets intrinsic motivation since students are working towards
              something they genuinely want to create.
            </Text>
            <Text>
              Additionally, Dewey emphasized the importance of collaboration and reflection in the
              learning process. To incorporate these ideas, I added features that allow students to
              share their progress with friends, receive feedback, and reflect on what they have
              learned before moving on to the next lesson. Students can also share their
              accomplishments on LinkedIn, which helps target extrinsic motivation through
              recognition from others. By incorporating these features, I wanted to create a
              learning experience where students are not only gaining technical knowledge but also
              feel motivated by their own progress and the support of others.
            </Text>
          </section>
          <section className={classes.section} aria-labelledby="prototyping">
            <Title id="prototyping" order={2}>
              Low &amp; Mid-Fidelity Prototyping
            </Title>
            <Text>
              My initial design was more focused on figuring out the overall flow of the learning
              pathway and what features I wanted to include. I wanted users to be able to choose a
              project they were interested in, work through the relevant tutorials, and see how
              their progress contributed to their final goal. When moving to the mid-fidelity
              PowerPoint prototype, I started thinking more about how users would actually interact
              with these features. I made the navigation clearer, added descriptions to the
              different project options, and included clickable buttons so users could go through
              the learning pathway themselves. The overall idea stayed pretty similar, but I put
              more thought into making the experience intuitive and helping users understand how
              each step of the learning process brings them closer to completing their project.
            </Text>
            <Title order={3}>Low-Fidelity Prototype</Title>
            <div className={classes.figures}>
              <PrototypeFigure
                src={sketches}
                alt="Hand-drawn goal selection and tutorial sketches with a project pathway sidebar"
                caption="Early sketches pair goal selection with a tutorial and coding editor."
              />
              <PrototypeFigure
                src={wireframes}
                alt="Eight wireframes mapping the journey from choosing a goal to earning and sharing a certificate"
                caption="The wireframes map the path from project choice through milestones, review, and completion."
              />
            </div>
            <Title order={3}>Mid-Fidelity Prototype</Title>
            <PrototypeFigure
              src={midFidelityGoal}
              alt="Mid-fidelity goal selection screen with six project options and short descriptions"
              caption="The goal-selection screen adds a short description for each project."
            />
            <PrototypeFigure
              src={midFidelityPath}
              alt="Mid-fidelity personalized learning path with milestones for HTML, CSS, JavaScript, and the final project"
              caption="The personalized path shows how each lesson contributes to the final project."
            />
          </section>
          <section className={classes.section} aria-labelledby="testing">
            <Title id="testing" order={2}>
              User Testing &amp; Final Prototype
            </Title>
            <Text>
              My initial idea was based on the issue that W3Schools' tutorials can feel repetitive
              and disconnected from students' personal goals. I wanted to address this by creating
              personalized learning pathways that allowed students to work towards a project they
              were interested in, which relates to Dewey's idea of learning by doing. After creating
              my low-fidelity prototype, I received feedback from the TA about incorporating growth
              mindset, peer collaboration, and more personalization. Based on this feedback, I added
              hints and smaller steps to help students when they get stuck, opportunities for
              students to share their projects and receive feedback, and more diverse project
              options that catered to different interests.
            </Text>
            <Text>
              When testing my mid-fidelity prototype, users seemed to like the overall idea of
              project-based learning. However, they suggested adding more color, making it clearer
              how each lesson contributes to the final project, and making progress and milestones
              more noticeable. I incorporated this feedback into my first high-fidelity prototype.
              After testing this version, I realized that the design felt too separate from the
              original W3Schools website. I wanted the feature to feel more like an extension of the
              existing website, so for my second high-fidelity prototype, I incorporated more of
              W3Schools' original layout, navigation, and tutorial format. I also fixed some broken
              transitions between screens.
            </Text>
            <Text>
              I received much more positive feedback on my second high-fidelity prototype,
              especially in regard to how well it fit into the original website. However, some users
              were still confused about which buttons they could press. I also received feedback
              from the professor, which led me to add more screens showing how users could share
              their achievements on LinkedIn. This was something I wanted to expand on because it
              directly relates to extrinsic motivation. Overall, my main idea stayed pretty
              consistent throughout the design process, but each round of feedback helped me better
              understand how to support students when they struggle, encourage collaboration, make
              progress more visible, and target both intrinsic and extrinsic motivation while
              maintaining a cohesive experience with W3Schools.
            </Text>
            <Title order={3}>Final prototype walkthrough</Title>
            <List spacing="xs">
              <List.Item>Choose a project-based learning pathway.</List.Item>
              <List.Item>Share progress with friends or on LinkedIn.</List.Item>
              <List.Item>Share course completion on LinkedIn.</List.Item>
            </List>
            <figure className={classes.figure}>
              <Image
                src={playing ? demo : preview}
                alt="W3Schools prototype showing project selection, the learning path, and progress sharing"
                loading="lazy"
                width={800}
                height={519}
              />
              <figcaption>
                <Button variant="outline" onClick={() => setPlaying((wasPlaying) => !wasPlaying)}>
                  {playing ? 'Stop prototype GIF' : 'Play prototype GIF'}
                </Button>
              </figcaption>
            </figure>
            <Text
              component="a"
              href="https://drive.google.com/file/d/1R9Enp6mSRaCbKY73em5ZwoZ8UAdlZ8EI/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              td="underline"
            >
              Open the final prototype recording
            </Text>
          </section>
        </Stack>
      </Container>
    </Box>
  );
}

function PrototypeFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className={classes.figure}>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size image. ${alt}`}>
        <Image src={src} alt={alt} loading="lazy" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
