'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, X } from 'lucide-react'

const SOURCE_URL =
  'https://www.downtownnewwest.ca/blog/fitness-with-a-view-meet-nexora-fitness-coming-soon-to-our-district'

const Quote = ({ children }: { children: React.ReactNode }) => (
  <blockquote className="blog-quote">
    “{children}”<cite>— Nikhil Singh, founder of Nexora Fitness</cite>
  </blockquote>
)

export default function BlogTeaser() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="blog" className="blog" aria-labelledby="blog-heading">
      <div className="container">
        <span className="section-label">Blog · In the News</span>
        <h2 id="blog-heading" className="blog__title">
          Fitness With a <span className="text-cyan">View</span>
        </h2>

        <button className="blog-card" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <div className="blog-card__img">
            <Image
              src="/images/blog/quayside.webp"
              alt="Nexora Fitness at the Quayside"
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="blog-card__body">
            <span className="blog-card__meta">Downtown New Westminster · Nov 27</span>
            <h3>Meet Nexora Fitness, Coming Soon To Our District</h3>
            <p>
              Panoramic Fraser River views, hand-picked equipment and a founder with 15 years in
              fitness. Downtown New West sits down with Nikhil Singh to talk about why he chose River
              Market.
            </p>
            <span className="blog-card__cta">
              Read the story <ArrowRight size={16} />
            </span>
          </div>
        </button>
      </div>

      {open && (
        <div
          className="blog-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Fitness With a View article"
          onClick={() => setOpen(false)}
        >
          <article
            className="blog-modal__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="blog-modal__close" onClick={() => setOpen(false)} aria-label="Close article">
              <X size={20} />
            </button>

            <div className="blog-modal__hero">
              <Image
                src="/images/blog/exterior.webp"
                alt="Nexora Fitness exterior at River Market"
                fill
                sizes="800px"
                style={{ objectFit: 'cover' }}
              />
              <div className="blog-modal__hero-fade" />
            </div>

            <div className="blog-modal__content">
              <span className="blog-card__meta">Nov 27 · Written by Jaydee Dimmer-Drew</span>
              <h2>Fitness With a View: Meet Nexora Fitness, Coming Soon To Our District</h2>

              <p>Imagine starting your morning workout with panoramic views of the Fraser River, natural light pouring through the windows, and a gym designed to help you feel confident, comfortable, and motivated.</p>
              <p>That&apos;s the experience Nexora Fitness is bringing soon to River Market! Located on the upper level, at Unit 218 (closest to the second-floor entrance off the pedestrian overpass), this new gym is preparing to welcome everyone from first-time gymgoers to experienced athletes. But behind the carefully selected equipment and waterfront setting is a bigger vision: creating a space where people can work toward their fitness goals, feel supported and become part of a community.</p>
              <p>We connected with Nikhil Singh, founder of Nexora Fitness, to learn more about his journey in the fitness industry, what makes his new gym different, and why he chose Downtown New West as the place to bring his vision to life.</p>

              <h3>From 15 Years in Fitness to Building Something of His Own</h3>
              <p>For Nikhil, opening Nexora Fitness isn&apos;t simply about launching another gym. It&apos;s about bringing together more than 15 years of experience in personal training, coaching, and gym management to create the kind of fitness environment he&apos;s always envisioned.</p>
              <p>Over the years, he&apos;s learned that a successful fitness journey involves more than having access to workout equipment. The way people are welcomed, the support they receive and how comfortable they feel in a gym can make all the difference in helping them stay consistent. For him, progress looks different for everyone, and the gym should reflect that.</p>
              <Quote>Coaching showed me how much fitness can change someone&apos;s life. Building Nexora gave me the chance to create an environment where people can build confidence and keep growing</Quote>
              <figure className="blog-fig">
                <Image src="/images/blog/founder.webp" alt="Nikhil Singh, founder of Nexora Fitness" width={1000} height={700} style={{ width: '100%', height: 'auto' }} />
                <figcaption>Nikhil Singh, founder of Nexora Fitness.</figcaption>
              </figure>
              <p>Those experiences inspired him to create Nexora around a simple philosophy: Become Your Next Self.</p>

              <h3>Why the River Market?</h3>
              <p>When searching for the right location, Nikhil found something special about the River Market and the Quayside neighbourhood. For years, the location has been a familiar gathering place for residents and visitors, bringing together local businesses, food, shopping, and community experiences along the waterfront. Nikhil saw an opportunity to become part of a neighbourhood that already holds meaning for the people who live and spend time here.</p>
              <Quote>The River Market feels like home to a lot of people, and I liked the idea of becoming part of a place that already means something to its neighbours.</Quote>
              <p>His goal is to add a fitness space that the community can easily incorporate into their daily routines. And with the Fraser River right outside the windows, the location offered another opportunity Nikhil couldn&apos;t pass up.</p>

              <h3>A Workout With a View: What Makes Nexora Fitness Different?</h3>
              <p>Instead of traditional enclosed workout spaces, Nexora features an open training floor with large windows overlooking the waterfront. The cardio equipment will be positioned along the windows, allowing members to enjoy the scenery while running, climbing, or warming up.</p>
              <p>But the view isn&apos;t reserved for cardio enthusiasts. The open layout allows natural light to reach deeper into the gym, creating a bright, spacious atmosphere throughout the training floor.</p>
              <Quote>When I stood at the windows, I knew I wanted the river to be part of the workout.</Quote>
              <p>Nikhil hopes the setting will offer members a moment of calm and help them feel ready to take on their workouts. And while the waterfront location is certainly a highlight, he has put just as much thought into what goes inside the gym.</p>

              <h3>Every Machine Has a Purpose</h3>
              <p>Rather than ordering a standard collection of machines, he has personally selected each piece of equipment, considering its movement, level of comfort and contribution to the overall training experience. The gym brings together equipment from six brands, chosen for their different strengths and training applications, giving people the flexibility to build workouts that suit their individual goals, whether that&apos;s improving general fitness, building strength, or training at a more advanced level.</p>

              <h3>Privacy, Comfort and Room to Recharge</h3>
              <p>Nexora&apos;s attention to detail also extends beyond the workout floor. The gym will feature five private, all-gender washrooms, each equipped with its own shower, giving members a private space to change and freshen up. Members will also have access to an Evolt body composition scanner, which can help them monitor measurements such as muscle mass and body fat over time.</p>
              <p>Looking ahead, Nexora is planning additional services, including on-site massage therapy, physiotherapy, active rehabilitation, personal training, and massage chairs. These future services are intended to complement the training experience and give members more options for recovery and ongoing support.</p>

              <h3>Fitness That Fits Your Schedule</h3>
              <p>The gym will offer three membership options: month-to-month, one-year and two-year plans. One feature Nikhil is particularly excited about is the ability for members to cancel any of these plans by providing the required notice. He wants the membership terms to be clear from the beginning, giving people more flexibility when choosing a plan that works for their circumstances.</p>
              <p>Nexora is also prioritizing the first-visit experience. Members can receive body composition assessments, with physical assessments available for those who need them. Some people will arrive knowing exactly what they want to do. Others might need a little guidance to get started. Nikhil wants both groups to feel equally welcome and comfortable asking for help.</p>

              <h3>More Than a Gym: Becoming Part of the Quayside Community</h3>
              <p>As Nexora prepares to open, Nikhil is already thinking about how the business can connect with its neighbours. For the grand opening, he&apos;s exploring the idea of inviting community members to tour the finished gym and giving nearby businesses an opportunity to set up small booths and introduce themselves.</p>
              <p>It&apos;s an idea that reflects why he chose River Market in the first place: he wants Nexora to be part of the neighbourhood, not just another business operating within it. While the final grand opening details are still being confirmed, one thing is clear: Nikhil is looking forward to welcoming the community and sharing the space he&apos;s been working so carefully to create.</p>

              <h3>Ready to Become Your Next Self?</h3>
              <p>If you&apos;re looking for a new gym to join in Downtown New West, hoping to restart your fitness routine or simply curious about working out with a view of the Fraser River, Nexora Fitness is getting ready to open its doors at River Market! The team is currently welcoming inquiries from prospective members, with more details about the grand opening to come.</p>
              <p className="blog-modal__contact">
                📍 Unit 218, River Market, 810 Quayside Drive, New Westminster<br />
                🌐 www.nexorafitness.ca<br />
                📱 @nexorafitness.ca
              </p>

              <div className="blog-modal__footer">
                <a href="#waitlist" className="btn-primary" onClick={() => setOpen(false)}>Join Nexora</a>
                <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="blog-modal__source">
                  Originally published by Downtown New Westminster BIA ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      )}

      <style jsx>{`
        .blog { padding: var(--section-pad-y) 0; background: var(--black); }
        .blog__title {
          font-family: var(--font-display);
          font-weight: 900;
          text-transform: uppercase;
          font-size: clamp(34px, 5vw, 64px);
          line-height: 1;
          margin: 8px 0 40px;
        }
        .blog-card {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          width: 100%;
          text-align: left;
          color: inherit;
          background: var(--surface);
          border: 1px solid var(--cyan-border);
          border-radius: var(--radius-card);
          cursor: pointer;
          padding: 0;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .blog-card:hover {
          transform: translateY(-6px) scale(1.01);
          border-color: var(--cyan-hover);
          box-shadow: var(--glow-md);
        }
        .blog-card__img { position: relative; min-height: 340px; }
        .blog-card__body { padding: clamp(24px, 4vw, 56px); display: flex; flex-direction: column; justify-content: center; gap: 16px; }
        .blog-card__meta {
          font-family: var(--font-display);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-size: 13px;
          color: var(--cyan);
        }
        .blog-card h3 {
          font-family: var(--font-display);
          font-weight: 800;
          text-transform: uppercase;
          font-size: clamp(24px, 3vw, 38px);
          line-height: 1.05;
          color: var(--white);
        }
        .blog-card p { color: var(--muted); line-height: 1.6; }
        .blog-card__cta {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--font-display); letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--cyan); font-weight: 700;
          transition: gap 0.25s ease, text-shadow 0.25s ease;
        }
        .blog-card:hover .blog-card__cta { gap: 16px; text-shadow: 0 0 12px var(--cyan-hover); }

        .blog-modal {
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px);
          display: flex; justify-content: center; align-items: flex-start;
          overflow-y: auto; padding: 5vh 16px;
          animation: modalFadeIn 0.25s ease forwards;
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .blog-modal__panel {
          position: relative; width: 100%; max-width: 780px;
          background: var(--surface); border: 1px solid var(--cyan-border);
          border-radius: var(--radius-card); box-shadow: var(--glow-lg);
          animation: panelSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes panelSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .blog-modal__close {
          position: absolute; top: 14px; right: 14px; z-index: 2;
          width: 40px; height: 40px; display: grid; place-items: center;
          background: rgba(8, 8, 8, 0.7); color: var(--white);
          border: 1px solid var(--cyan-border); cursor: pointer;
          transition: box-shadow 0.25s ease, color 0.25s ease;
        }
        .blog-modal__close:hover { color: var(--cyan); box-shadow: var(--glow-sm); }
        .blog-modal__hero { position: relative; height: 280px; }
        .blog-modal__hero-fade { position: absolute; inset: 0; background: linear-gradient(to top, var(--surface), transparent 60%); }
        .blog-modal__content { padding: 8px clamp(20px, 5vw, 56px) 48px; }
        .blog-modal__content h2 {
          font-family: var(--font-display); font-weight: 900; text-transform: uppercase;
          font-size: clamp(28px, 4vw, 44px); line-height: 1.05; margin: 12px 0 28px;
        }
        .blog-modal__content h3 {
          font-family: var(--font-display); font-weight: 800; text-transform: uppercase;
          font-size: 24px; color: var(--cyan); margin: 36px 0 12px;
        }
        .blog-modal__content p { color: var(--text); line-height: 1.75; margin-bottom: 16px; }
        .blog-modal__content :global(.blog-quote) {
          margin: 24px 0; padding: 4px 0 4px 20px; border-left: 2px solid var(--cyan);
          font-size: 20px; font-style: italic; color: var(--white); box-shadow: -8px 0 24px -12px var(--cyan-hover);
        }
        .blog-modal__content :global(.blog-quote cite) { display: block; margin-top: 8px; font-size: 13px; font-style: normal; color: var(--muted); letter-spacing: 0.08em; }
        .blog-fig { margin: 24px 0; }
        .blog-fig figcaption { font-size: 13px; color: var(--muted); margin-top: 8px; }
        .blog-modal__contact { background: var(--surface2); padding: 16px 20px; border-left: 2px solid var(--cyan); }
        .blog-modal__footer { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; margin-top: 32px; }
        .blog-modal__source { color: var(--muted); font-size: 14px; }
        .blog-modal__source:hover { color: var(--cyan); }

        @media (max-width: 800px) {
          .blog-card { grid-template-columns: 1fr; }
          .blog-card__img { min-height: 220px; }
        }
      `}</style>
    </section>
  )
}
