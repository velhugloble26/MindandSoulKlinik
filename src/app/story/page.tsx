"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import {
  HoverZoomContainer,
  HoverZoomImage,
} from "@/components/ui/Motion";

const KIRAN_STORY_IMG = "./kiran_khular.avif";
const understanding_people =
  "https://images.openai.com/static-rsc-4/CenUEEOEJxWWcAf0ITBOc1dpqZvfBlavf4HH7wNWxGqMACKUJztqVSDeaX-KOtp3FmszRYXpJ_LtaIpbIY_hjtJr-aGk_rvsMKZyzryYPS4OmYCLGNzVjV25-FCIhv27E4qJsl-ANGy7uWbZVGVn4O_PbUe-eaCSxGvz9IDkzwg?purpose=inline";

const everyone_deserves =
  "https://images.openai.com/static-rsc-4/quW3I43j2UuQlrnXQ66HKfRAoZJHD1N0BlHX6XmEmIsJaRA5Bkvukixnz0Z7fPjz6UcVLwcwxN113EwpJyTYrj5SHZRDZuE7mUr0ZAUS_jNI9SuPh6_NJZA628B9fpqJL-g2eeHs8TBuWkMXB16R2yhq37FV9BzeaGX3G0koXzA-tnKJD3q60pccpA9ppN7l?purpose=fullsize";

const therapy_should_fit_person =
  "https://images.openai.com/static-rsc-4/LNDCj8xvjuUMkbDWm5YW1Xgn6ujJakckkwxa9YEs48smLO0bABFNt2Hg7B5SQb86-MsHxdEE4jg6aTXtUh3POe8awgmV2oouhwkTb5n5XutjcH5FQZ5GBL3AqmqgaHFMo_OxDHoaHDoZbs4FaXf-tBDxGhaFv9od10CSZBlsqvN6RLjWcRFhm8FQael4vJR9?purpose=fullsize";

const beginConversationImage =
  "https://images.openai.com/static-rsc-4/J-sYuNLTBkw9P2Eu87Ejjw70CUjIvfoqvzX0ijhUQlpYFrR1b4dtjUccvhiS1d88F4BUaWJbiVWbdGZmZg-8fd21xnehvlpjoOTN21PT2Wg_iJ-RdbAnI9-S7M8gMrnt6shBimMgF00HYinnnZTDa9pHDLyP2BAmzSmK1ZMRUlqOuXnG8O5GVS2efSXGd9n6?purpose=fullsize";

export default function StoryPage() {
  return (
    <>
      <Navbar />

      <main className="design-system-page">
        <Reveal className="section-pad py-section story-editorial-section">
          <div className="max-w-375 mx-auto w-full">
            <div className="story-editorial-card story-editorial-card--sticky-image">
              <div className="story-editorial-content">
                <Reveal>
                  <p className="story-editorial-eyebrow">
                    Her Story, In Her Own Words
                  </p>
                  <h1 className="story-editorial-title">
                    What Gave Birth to M.A.S.K.?
                  </h1>
                </Reveal>

                <Reveal className="story-editorial-copy">
                  <p>
                    M.A.S.K. was not born out of a business idea. It was born
                    out of life experiences, personal challenges,
                    self-discovery and a growing desire to make a difference
                    in people's lives.
                  </p>

                  <blockquote className="story-understanding-quote italic">
                    Sometimes, the journey to helping others begins with
                    learning to understand and heal ourselves.
                  </blockquote>

                  <p>
                    I didn't always work as a therapist. In fact, my journey
                    into the world of mental health took a rather different
                    route.
                  </p>

                  <p>
                    I began my academic journey with a Bachelor of Fine Arts
                    from Delhi College of Art, University of Delhi. Soon
                    after, I stepped into the export industry, where I spent
                    nearly 30 years of my life. What started as a job
                    eventually evolved into running my own business.
                    Along the way, I got married, became a mother to two
                    wonderful children and experienced the many roles and
                    responsibilities that life brings with it.
                  </p>

                  <p>
                    Like most people, my journey was a mixture of beautiful
                    moments, unexpected challenges, personal struggles and
                    important life lessons. Marriage, motherhood, family
                    relationships, changing environments and the everyday
                    demands of life taught me things that no textbook could.
                  </p>

                  <p>
                    Somewhere along the way, I began to question myself and
                    struggled with my own confidence. This led me to enrol
                    in a course in Soft Skills Training and Image Management.
                    Little did I know that this decision would open an
                    entirely new chapter in my life.
                  </p>

                  <p>
                    It was during this course that someone suggested I
                    explore psychology. The suggestion stayed with me, and
                    I decided to pursue a Master's degree in Psychology
                    from Indira Gandhi National Open University (IGNOU).
                  </p>

                  <p>
                    Psychology had always interested me, particularly the
                    emotional world of teenagers and the often-unspoken gap
                    between parents and their children. I wanted to
                    understand what goes on in a young person's mind, why
                    communication breaks down within families, and how we
                    could build healthier relationships.
                  </p>

                  <p>
                    During the second year of my studies, I had the
                    opportunity to intern under a psychologist. This was
                    my first real exposure to counselling and hypnotherapy.
                    It was an experience that made me realise that there
                    was so much more to understanding human behaviour than
                    what we see on the surface.
                  </p>

                  <p>
                    But perhaps one of the most important lessons came
                    when I realised that before helping others, I needed
                    to understand and work on myself.
                  </p>

                  <p>
                    I began my own journey of counselling and hypnotherapy.
                    Working through deeply rooted patterns, emotions and
                    beliefs helped me understand how much of what we
                    experience in the present can be connected to things
                    we may have carried within us for years.
                  </p>

                  <p>
                    It changed the way I looked at healing. I began to
                    appreciate that sometimes people don't need to be
                    told what to do; they need a safe space where they
                    can be heard, understood and supported as they find
                    their own way forward.
                  </p>

                  <p>
                    When the COVID-19 pandemic brought the world to a
                    standstill, I chose to use that time to deepen my
                    learning. I enrolled in and completed various courses
                    in different therapeutic approaches, gradually
                    building my knowledge and practical skills in
                    psychological counselling.
                  </p>

                  <p>
                    Over time, what began as an interest became a calling.
                  </p>

                  <p>
                    My years of life experience, combined with academic
                    learning, professional training and my own personal
                    journey, shaped the way I wanted to work with people.
                    I wanted to create a space where individuals could
                    explore their emotions, understand their patterns,
                    work through their challenges and reconnect with
                    themselves without fear of judgement.
                  </p>

                  <p>
                    <strong>
                      And that is how Mind And Soul Klinic (M.A.S.K.)
                      came into being.
                    </strong>
                  </p>

                  <p>
                    M.A.S.K. represents more than a name or a place where
                    therapy happens. It represents my belief that every
                    individual has a story, every struggle deserves to
                    be heard, and every person deserves an opportunity
                    to understand themselves better and move towards
                    a healthier, more fulfilling life.
                  </p>

                  <p>
                    My journey has taught me that healing is not about
                    becoming someone else. It is about understanding
                    who you are, making peace with your experiences
                    and discovering the strength to move forward.
                  </p>

                  <p>
                    <strong>
                      M.A.S.K. was born from my own journey of
                      self-discovery, and today it is my way of helping
                      others begin theirs.
                    </strong>
                  </p>
                </Reveal>

                <Reveal delay={0.55}>
                  <div className="story-hero-actions">
                    <Link href="/conversation" className="btn btn-primary">
                      Begin a Conversation
                    </Link>

                    <Link href="/book-session" className="btn btn-primary">
                      Book a Session
                    </Link>
                  </div>
                </Reveal>
              </div>

              <Reveal
                delay={0.55}
                direction="left"
                className="story-editorial-image-column"
              >
                <HoverZoomContainer className="story-editorial-media">
                  <HoverZoomImage
                    src={KIRAN_STORY_IMG}
                    alt="Kiran Khullar, therapist at Mind And Soul Klinic"
                    baseScale={1}
                    className="h-full w-full object-cover"
                  />
                </HoverZoomContainer>
              </Reveal>
            </div>
          </div>
        </Reveal>

        <Reveal className="section-pad py-section story-understanding-section">
          <div className="max-w-375 mx-auto w-full">
            <div className="story-understanding-card">
              <div className="story-understanding-content">
                <Reveal>
                  <h2 className="story-understanding-title">
                    A New Chapter in Psychology
                  </h2>
                </Reveal>

                <Reveal className="story-understanding-copy">
                  <p>
                    Somewhere along the way, I began to question myself and
                    struggled with my own confidence. This led me to enrol in
                    a course in Soft Skills Training and Image Management.
                    Little did I know that this decision would open an entirely
                    new chapter in my life.
                  </p>
                  <p>
                    It was during this course that someone suggested I explore
                    psychology. The suggestion stayed with me, and I decided
                    to pursue a Master&apos;s degree in Psychology from Indira
                    Gandhi National Open University (IGNOU).
                  </p>
                  <p>
                    Psychology had always interested me, particularly the
                    emotional world of teenagers and the often-unspoken gap
                    between parents and their children. I wanted to understand
                    what goes on in a young person&apos;s mind, why communication
                    breaks down within families, and how we could build
                    healthier relationships.
                  </p>
                  <p>
                    During the second year of my studies, I had the opportunity
                    to intern under a psychologist. This was my first real
                    exposure to counselling and hypnotherapy. It was an
                    experience that made me realise that there was so much more
                    to understanding human behaviour than what we see on the
                    surface.
                  </p>
                </Reveal>
              </div>

              <Reveal
                delay={0.2}
                direction="left"
                className="story-understanding-image-column"
              >
                <HoverZoomContainer className="story-understanding-media">
                  <HoverZoomImage
                    src={understanding_people}
                    alt="Kiran's journey from life experience to psychology"
                    className="h-full w-full object-cover"
                    baseScale={1}
                  />
                </HoverZoomContainer>
              </Reveal>
            </div>
          </div>
        </Reveal>

        <Reveal className="section-pad py-section story-editorial-section">
          <div className="max-w-375 mx-auto w-full">
            <div className="story-editorial-card story-editorial-card--image-left">
              <div className="story-editorial-content">
                <Reveal>
                  <h2 className="story-editorial-title">
                    Understanding Myself Before Helping Others
                  </h2>
                </Reveal>

                <Reveal className="story-editorial-copy">
                  <p>
                    Perhaps one of the most important lessons came when I
                    realised that before helping others, I needed to understand
                    and work on myself.
                  </p>
                  <p>
                    I began my own journey of counselling and hypnotherapy.
                    Working through deeply rooted patterns, emotions and beliefs
                    helped me understand how much of what we experience in the
                    present can be connected to things we may have carried
                    within us for years.
                  </p>
                  <p>
                    It changed the way I looked at healing. I began to appreciate
                    that sometimes people don&apos;t need to be told what to do;
                    they need a safe space where they can be heard, understood
                    and supported as they find their own way forward.
                  </p>
                  <blockquote className="story-understanding-quote italic">
                    Sometimes, the journey to helping others begins with
                    learning to understand and heal ourselves.
                  </blockquote>
                </Reveal>
              </div>

              <Reveal
                delay={0.3}
                direction="right"
                className="story-editorial-image-column"
              >
                <HoverZoomContainer className="story-editorial-media">
                  <HoverZoomImage
                    src={everyone_deserves}
                    alt="A safe space for understanding and healing"
                    className="h-full w-full object-cover object-center"
                    baseScale={1.03}
                  />
                </HoverZoomContainer>
              </Reveal>
            </div>
          </div>
        </Reveal>

        <Reveal className="section-pad py-section story-editorial-section">
          <div className="max-w-375 mx-auto w-full">
            <div className="story-editorial-card">
              <Reveal
                direction="right"
                className="story-editorial-image-column"
              >
                <div className="story-editorial-media">
                  <HoverZoomContainer className="absolute inset-0 h-full w-full overflow-hidden">
                    <HoverZoomImage
                      src={therapy_should_fit_person}
                      alt="The therapeutic journey that gave birth to M.A.S.K."
                      className="h-full w-full object-cover"
                      baseScale={1.05}
                    />
                  </HoverZoomContainer>
                </div>
              </Reveal>

              <Reveal className="story-editorial-content story-editorial-copy">
                <h2 className="story-editorial-title">
                  From an Interest to a Calling
                </h2>
                <p>
                  When the COVID-19 pandemic brought the world to a standstill,
                  I chose to use that time to deepen my learning. I enrolled
                  in and completed various courses in different therapeutic
                  approaches, gradually building my knowledge and practical
                  skills in psychological counselling.
                </p>
                <p>
                  Over time, what began as an interest became a calling.
                </p>
                <p>
                  My years of life experience, combined with academic learning,
                  professional training and my own personal journey, shaped
                  the way I wanted to work with people. I wanted to create a
                  space where individuals could explore their emotions,
                  understand their patterns, work through their challenges and
                  reconnect with themselves without fear of judgement.
                </p>
                <p className="font-medium ui-heading">
                  And that is how Mind And Soul Klinic (M.A.S.K.) came into
                  being.
                </p>
              </Reveal>
            </div>
          </div>
        </Reveal>

        <Reveal className="section-pad py-section story-editorial-section">
          <div className="max-w-375 mx-auto w-full">
            <div className="story-editorial-card story-editorial-card--image-left">
              <div className="story-editorial-content">
                <Reveal>
                  <h2 className="story-editorial-title">
                    M.A.S.K. Today
                  </h2>
                </Reveal>

                <Reveal delay={0.5} className="story-editorial-copy">
                  <p>
                    M.A.S.K. represents more than a name or a place where
                    therapy happens. It represents my belief that every
                    individual has a story, every struggle deserves to be
                    heard, and every person deserves an opportunity to
                    understand themselves better and move towards a healthier,
                    more fulfilling life.
                  </p>
                  <p>
                    Today, through M.A.S.K., I work with individuals navigating
                    anxiety, depression, relationship difficulties, emotional
                    struggles and the many challenges that life can bring.
                  </p>
                  <p>
                    My journey has taught me that healing is not about becoming
                    someone else. It is about understanding who you are, making
                    peace with your experiences and discovering the strength to
                    move forward.
                  </p>
                  <p className="font-medium ui-heading">
                    M.A.S.K. was born from my own journey of self-discovery,
                    and today it is my way of helping others begin theirs.
                  </p>
                </Reveal>

                <Reveal delay={0.55}>
                  <div className="story-hero-actions">
                    <Link href="/conversation" className="btn btn-primary">
                      Begin a Conversation
                    </Link>
                    <Link href="/book-session" className="btn btn-primary">
                      Book a Session
                    </Link>
                  </div>
                </Reveal>
              </div>

              <Reveal
                delay={0.3}
                direction="right"
                className="story-editorial-image-column"
              >
                <HoverZoomContainer className="story-editorial-media">
                  <HoverZoomImage
                    src={beginConversationImage}
                    alt="Begin a conversation with Mind And Soul Klinic"
                    className="h-full w-full object-cover"
                    baseScale={1.05}
                  />
                </HoverZoomContainer>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </main>
    </>
  );
}
