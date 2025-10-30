import type { Metadata } from 'next';
import { CheckCircle, Clock, FileText, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Submit - Vox Clara',
  description: 'Submit your work to Vox Clara. Learn about our submission guidelines, process, and requirements.',
};

const submissionSteps = [
  {
    icon: FileText,
    title: 'Prepare Your Submission',
    description: 'Review our guidelines and format your work according to our style requirements.',
  },
  {
    icon: Clock,
    title: 'Submit Before Deadline',
    description: 'Email your submission to editors@voxclara.com by the published deadline.',
  },
  {
    icon: Users,
    title: 'Peer Review Process',
    description: 'Our editorial board and reviewers will evaluate your work for quality and fit.',
  },
  {
    icon: CheckCircle,
    title: 'Publication Decision',
    description: 'You will receive notification of our decision within 4-6 weeks.',
  },
];

export default function SubmitPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl">
            Submit Your Work
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We welcome submissions from students exploring Christian thought across all disciplines. 
            Join our community of scholars committed to faithful inquiry.
          </p>
        </div>

        {/* Submission Process */}
        <section className="mb-16">
          <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
            Submission Process
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {submissionSteps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                  <step.icon className="h-8 w-8 text-sage" />
                </div>
                <h3 className="text-lg font-medium text-charcoal mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Academic Articles */}
          <section className="bg-cream rounded-lg p-8">
            <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
              Academic Articles
            </h2>
            
            <h3 className="text-lg font-medium text-charcoal mb-3">What We&apos;re Looking For</h3>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>• Original research or scholarly analysis</li>
              <li>• Engagement with Christian thought and tradition</li>
              <li>• Clear thesis and well-supported arguments</li>
              <li>• Academic rigor and proper documentation</li>
              <li>• Length: 3,000-8,000 words</li>
            </ul>

            <h3 className="text-lg font-medium text-charcoal mb-3">Formatting Requirements</h3>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>• Chicago Manual of Style (17th edition)</li>
              <li>• 12-point Times New Roman font</li>
              <li>• Double-spaced throughout</li>
              <li>• 1-inch margins on all sides</li>
              <li>• Include abstract (150-250 words) and keywords</li>
            </ul>

            <h3 className="text-lg font-medium text-charcoal mb-3">Submission Deadlines</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Spring Issue: February 15</li>
              <li>• Fall Issue: September 15</li>
            </ul>
          </section>

          {/* Blog Posts */}
          <section className="bg-white border border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
              Blog Reflections
            </h2>
            
            <h3 className="text-lg font-medium text-charcoal mb-3">What We&apos;re Looking For</h3>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>• Thoughtful reflections on faith and culture</li>
              <li>• Personal insights and experiences</li>
              <li>• Current events through a Christian lens</li>
              <li>• Book reviews and cultural commentary</li>
              <li>• Length: 800-2,500 words</li>
            </ul>

            <h3 className="text-lg font-medium text-charcoal mb-3">Formatting Requirements</h3>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>• Accessible, engaging writing style</li>
              <li>• Clear structure with subheadings</li>
              <li>• Minimal academic citations (as needed)</li>
              <li>• Include brief author bio (50 words)</li>
              <li>• Suggest relevant tags and category</li>
            </ul>

            <h3 className="text-lg font-medium text-charcoal mb-3">Submission</h3>
            <p className="text-gray-600">
              Blog posts are accepted on a rolling basis throughout the year.
            </p>
          </section>
        </div>

        {/* Contact and Guidelines */}
        <section className="mt-16">
          <div className="bg-charcoal rounded-lg p-8 text-center">
            <h2 className="text-2xl font-serif font-semibold text-white mb-4">
              Ready to Submit?
            </h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Send your submission along with a brief cover letter to our editorial team. 
              We&apos;ll acknowledge receipt within 48 hours and provide updates throughout the review process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:editors@voxclara.com"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-charcoal bg-white hover:bg-gray-50 transition-colors"
              >
                Submit Your Work
              </a>
              <a
                href="mailto:editors@voxclara.com?subject=Submission Questions"
                className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-charcoal transition-colors"
              >
                Ask Questions
              </a>
            </div>
          </div>
        </section>

        {/* Writing Tips */}
        <section className="mt-16">
          <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
            Writing Tips
          </h2>
          <div className="prose prose-lg mx-auto max-w-text">
            <h3>For Academic Articles</h3>
            <ul>
              <li>Begin with a clear research question or thesis</li>
              <li>Engage substantively with relevant scholarly sources</li>
              <li>Demonstrate understanding of Christian theological tradition</li>
              <li>Show awareness of different perspectives on your topic</li>
              <li>Write for an educated but not specialist audience</li>
            </ul>

            <h3>For Blog Reflections</h3>
            <ul>
              <li>Start with a compelling hook or personal anecdote</li>
              <li>Make your main point clear early in the piece</li>
              <li>Use concrete examples and illustrations</li>
              <li>Connect personal experience to broader themes</li>
              <li>End with a thought-provoking conclusion</li>
            </ul>

            <h3>For All Submissions</h3>
            <ul>
              <li>Proofread carefully for grammar, spelling, and clarity</li>
              <li>Ensure your work is original and properly attributed</li>
              <li>Consider your audience and write accessibly</li>
              <li>Show humility and grace in addressing complex topics</li>
              <li>Let your passion for truth and faith shine through</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}