import type { Metadata } from 'next';
import { Mail, Linkedin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Team - Vox Clara',
  description: 'Meet the editorial board and staff writers of Vox Clara, committed to excellence in Christian scholarship.',
};

const editorialBoard = [
  {
    name: 'Justin Lee',
    role: 'Editor-in-Chief',
    bio: 'Senior studying Philosophy and Theology, with research interests in medieval philosophy and contemporary ethics.',
    email: 'sarah@voxclara.com',
    linkedin: 'https://linkedin.com/in/sarahchen',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Managing Editor',
    bio: 'Junior in History and Religious Studies, focusing on the intersection of faith and social justice movements.',
    email: 'michael@voxclara.com',
  },
  {
    name: 'Emily Thompson',
    role: 'Academic Editor',
    bio: 'Graduate student in Systematic Theology, with expertise in peer review and academic writing standards.',
    email: 'emily@voxclara.com',
  },
];

const staffWriters = [
  {
    name: 'David Kim',
    role: 'Staff Writer',
    bio: 'Sophomore in English Literature, exploring the relationship between faith and creative expression.',
  },
  {
    name: 'Rachel Martinez',
    role: 'Staff Writer',
    bio: 'Senior in Philosophy, with particular interests in epistemology and the philosophy of religion.',
  },
  {
    name: 'Jonathan Park',
    role: 'Staff Writer',
    bio: 'Junior in Biblical Studies, researching ancient Near Eastern contexts and contemporary application.',
  },
];

interface TeamMemberCardProps {
  member: {
    name: string;
    role: string;
    bio: string;
    email?: string;
    linkedin?: string;
  };
}

function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-xl font-serif font-medium text-charcoal">{member.name}</h3>
        <p className="text-sage font-medium">{member.role}</p>
      </div>
      <p className="text-gray-600 mb-4">{member.bio}</p>
      <div className="flex space-x-3">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="text-gray-400 hover:text-sage transition-colors"
            aria-label={`Email ${member.name}`}
          >
            <Mail className="h-5 w-5" />
          </a>
        )}
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-sage transition-colors"
            aria-label={`${member.name} on LinkedIn`}
          >
            <Linkedin className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
}

export default function TeamPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl">
            Our Team
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Meet the dedicated students and scholars who make Vox Clara possible, 
            committed to excellence in Christian thought and academic inquiry.
          </p>
        </div>

        {/* Editorial Board */}
        <section className="mb-16">
          <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
            Editorial Board
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {editorialBoard.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </section>

        {/* Staff Writers */}
        <section>
          <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
            Staff Writers
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {staffWriters.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </section>

        {/* Join Us */}
        <section className="mt-16 bg-cream rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-serif font-semibold text-charcoal mb-4">
              Join Our Team
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We&apos;re always looking for passionate students who want to contribute to thoughtful 
              Christian scholarship. Whether as writers, editors, or in other capacities, 
              there are many ways to get involved.
            </p>
            <a
              href="mailto:editors@voxclara.com"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sage hover:bg-sage/90 transition-colors"
            >
              Get Involved
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}