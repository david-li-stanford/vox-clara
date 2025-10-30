import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - Vox Clara',
  description: 'Learn about Vox Clara, our mission, vision, and the community of student scholars exploring Christian thought.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-text px-6 py-16 lg:px-8 lg:py-24">
        <div className="prose prose-lg mx-auto">
          <h1>About Vox Clara</h1>
          
          <p className="lead text-xl text-gray-600 mb-8">
            Vox Clara is a student journal dedicated to exploring Christian thought through 
            rigorous academic inquiry, thoughtful dialogue, and contemplative reflection.
          </p>

          <h2>Our Mission</h2>
          <p>
            We believe that faith and reason are not opposing forces, but complementary paths 
            to understanding truth. Our journal provides a platform for students to engage 
            with the great questions of life through the lens of Christian thought, examining 
            theology, philosophy, ethics, culture, and contemporary issues with both intellectual 
            rigor and spiritual depth.
          </p>

          <h2>Our Vision</h2>
          <p>
            We envision a community of student scholars who are unafraid to wrestle with 
            complex questions, who seek truth with humility and grace, and who contribute 
            to the ongoing conversation between faith and learning. Through our published 
            works, we aim to:
          </p>
          <ul>
            <li>Foster thoughtful dialogue between faith and reason</li>
            <li>Provide a platform for emerging Christian voices</li>
            <li>Encourage rigorous academic exploration of theological and philosophical questions</li>
            <li>Build bridges between academic disciplines and Christian thought</li>
            <li>Cultivate a community of scholars committed to truth-seeking</li>
          </ul>

          <h2>Our History</h2>
          <p>
            Founded by a group of students passionate about the intersection of faith and 
            learning, Vox Clara began as a small publication seeking to create space for 
            serious academic work within a Christian framework. Since our founding, we have 
            published works from students across various disciplines, always maintaining 
            our commitment to academic excellence and faithful inquiry.
          </p>

          <h2>What We Publish</h2>
          <p>
            Our journal features two primary types of content:
          </p>
          
          <h3>Academic Articles</h3>
          <p>
            Peer-reviewed scholarly pieces that engage with theology, philosophy, ethics, 
            literature, history, and other disciplines from a Christian perspective. These 
            articles undergo rigorous review and represent the highest quality of student 
            academic work.
          </p>

          <h3>Reflective Essays</h3>
          <p>
            More informal pieces that explore questions of faith, culture, and contemporary 
            life. These blog-style posts provide space for ongoing conversation and reflection 
            on issues that matter to our community.
          </p>

          <h2>Contact Us</h2>
          <p>
            We welcome questions, suggestions, and submissions from students who share our 
            passion for thoughtful Christian scholarship. Reach out to us at{' '}
            <a href="mailto:editors@voxclara.com">editors@voxclara.com</a> or learn more 
            about our submission process on our{' '}
            <a href="/submit">submission guidelines page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}