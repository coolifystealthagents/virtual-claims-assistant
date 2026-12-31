import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { december30BlogPosts } from './december30-blog';
import { november01BlogPosts } from './november01-blog';
import { november03BlogPosts } from './november03-blog';
import { november04BlogPosts } from './november04-blog';
import { november06BlogPosts } from './november06-blog';
import { november17BlogPosts } from './november17-blog';
import { november19BlogPosts } from './november19-blog';
import { november20BlogPosts } from './november20-blog';
import { november21BlogPosts } from './november21-blog';
import { november23BlogPosts } from './november23-blog';
import { november24BlogPosts } from './november24-blog';
import { november22BlogPosts } from './november22-blog';
import { november18BlogPosts } from './november18-blog';
import { november16BlogPosts } from './november16-blog';
import { november11BlogPosts } from './november11-blog';
import { november10BlogPosts } from './november10-blog';
import { november09BlogPosts } from './november09-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november05BlogPosts } from './november05-blog';
import { november01ResearchPosts } from './november01-research';
import { november03ResearchPosts } from './november03-research';
import { november04ResearchPosts } from './november04-research';
import { november06ResearchPosts } from './november06-research';
import { november17ResearchPosts } from './november17-research';
import { november19ResearchPosts } from './november19-research';
import { november20ResearchPosts } from './november20-research';
import { november21ResearchPosts } from './november21-research';
import { november23ResearchPosts } from './november23-research';
import { november24ResearchPosts } from './november24-research';
import { november22ResearchPosts } from './november22-research';
import { november18ResearchPosts } from './november18-research';
import { november16ResearchPosts } from './november16-research';
import { november11ResearchPosts } from './november11-research';
import { november10ResearchPosts } from './november10-research';
import { november09ResearchPosts } from './november09-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november05ResearchPosts } from './november05-research';
import { october12BlogPosts } from './october12-blog';
import { october12ResearchPosts } from './october12-research';
import { october22BlogPosts } from './october22-blog';
import { october22ResearchPosts } from './october22-research';
import { october27BlogPosts } from './october27-blog';
import { october27ResearchPosts } from './october27-research';

export const LAST_CONTENT_REVIEW = '2026-10-20';

const legacyBlogPosts: BlogPost[] = [
  
];
const legacyResearchPosts: ResearchPost[] = [
  
];

const workflowImage = (slug: string) => {
  if (slug.includes('fnol')) return '/editorial/fnol-evidence.svg';
  if (slug.includes('document')) return '/editorial/document-provenance.svg';
  if (slug.includes('policyholder') || slug.includes('status')) return '/editorial/communication-register.svg';
  if (slug.includes('queue') || slug.includes('adjuster')) return '/editorial/queue-control.svg';
  if (slug.includes('subrogation')) return '/editorial/subrogation-record.svg';
  if (slug.includes('quality') || slug.includes('exception')) return '/editorial/quality-review.svg';
  return '/editorial/operations-boundary.svg';
};

const focusFromTitle = (title: string) => title.split(':')[1]?.trim().replace(/\.$/, '') || 'operational control review';
const subjectFromTitle = (title: string) => title.split(':')[0].trim();

function enrichLegacyResearch(post: ResearchPost): ResearchPost {
  const subject = subjectFromTitle(post.title);
  const originalFocus = focusFromTitle(post.title);
  const focus = ({
    'workflow boundary review': 'workflow boundary guide',
    'source quality audit': 'source quality checklist',
    'exception pattern study': 'exception handling brief',
    'review consistency report': 'review consistency guide'
  } as Record<string, string>)[originalFocus] || originalFocus;
  const sourceNames = post.sources.map((source) => source.label).join(', ');
  const sections = [
    {
      heading: `Scope of the ${focus}`,
      paragraphs: [
        `This brief examines ${subject.toLowerCase()} through the specific lens of ${focus}. It asks what an operations leader can verify from records, where uncertainty should remain visible, and which decisions must transfer to an authorized owner.`,
        `The review is intentionally administrative. It does not infer coverage, liability, fraud, valuation, reserve, payment, settlement, recovery rights, or legal compliance from the presence or speed of routine work.`
      ]
    },
    {
      heading: 'Evidence questions to ask',
      paragraphs: [
        `For each ${subject.toLowerCase()} record, ask which source supports the current state, when it was captured, who performed the check, and what evidence is still unavailable. A useful review preserves conflicting facts rather than silently selecting one.`,
        `Test whether another reviewer could reconstruct the sequence from the source record, request history, status definition, and escalation note. If not, the gap is a workflow finding rather than permission to fill the record with an assumption.`
      ]
    },
    {
      heading: 'Apply the finding to the workflow',
      paragraphs: [
        `Translate the stated finding into a short acceptance checklist for ${subject.toLowerCase()}. Name the eligible queue, required source fields, permitted administrative actions, completion evidence, and the event that returns work to the accountable team.`,
        `Start with a bounded sample that includes routine records and known exceptions. Record exclusions and unavailable evidence so the review describes the population honestly instead of presenting a selected group as the whole workflow.`
      ]
    },
    {
      heading: 'Owner and decision boundaries',
      paragraphs: [
        `An administrative specialist may gather, classify, compare, route, and document approved follow up. The designated claims professional retains judgment about claim meaning and outcome, while legal, compliance, privacy, and security owners retain questions in their disciplines.`,
        `Write escalation triggers in observable terms. A conflicting source, missing required item, failed communication, access concern, disputed fact, or request for a protected decision should identify the receiving owner and the evidence transferred.`
      ]
    },
    {
      heading: `Practical review for ${post.cluster.toLowerCase()}`,
      paragraphs: [
        `Reviewers should compare the record with its authoritative source, test the documented status criteria, inspect the transfer trail, and note whether corrections preserve prior values. Findings should distinguish an isolated record issue from a repeated process weakness.`,
        `Assign each confirmed weakness an owner, a due date, an affected record decision, and a verification method. Retest with a fresh sample after the repair takes effect, and label any change to the population or definition.`
      ]
    },
    {
      heading: 'Source interpretation',
      paragraphs: [
        `The source set for this brief includes ${sourceNames}. These public materials provide context for record quality, work boundaries, and information handling, but each keeps its original purpose and scope.`,
        `A local procedure should identify which requirements actually apply to the product, jurisdiction, contract, system, and organization. This synthesis is a set of operating questions, not a substitute for qualified professional advice.`
      ]
    },
    {
      heading: 'Limitations and responsible use',
      paragraphs: [
        `The cited sources do not establish a universal staffing ratio, response target, accuracy percentage, or causal claim for ${subject.toLowerCase()}. Volume, event conditions, source availability, systems, and definitions can all change the observed pattern.`,
        `Use the brief to design and inspect a controlled process. Do not treat administrative completion as proof of claim quality or use a descriptive change as proof that one staffing or workflow choice caused an outcome.`
      ]
    }
  ];
  return {
    ...post,
    title: `${subject}: ${focus}`,
    summary: `A public-source operational brief for defining, inspecting, and improving ${subject.toLowerCase()} workflows without claiming observed outcomes.`,
    finding: `This source synthesis proposes a visible boundary between routine preparation and accountable judgment for ${subject.toLowerCase()}. It does not report observed claim outcomes.`,
    thumbnail: workflowImage(post.slug),
    readTime: '8 min read',
    methodology: `We reviewed the listed public sources in their stated scope, then translated the ${focus} question into administrative evidence checks. No claim files or outcome data were used.`,
    sections,
    faq: [
      { q: `What does this ${focus} establish?`, a: `It establishes a practical way to inspect administrative evidence for ${subject.toLowerCase()}. It does not establish the merits or outcome of a claim.` },
      { q: 'Who owns exceptions?', a: 'The procedure should name the qualified owner for each exception type. Administrative staff document and route the issue without making the protected decision.' },
      { q: 'How should the team use the sources?', a: 'Use each source within its original scope, document local applicability, and obtain professional guidance for insurance, legal, privacy, security, and regulatory questions.' }
    ]
  };
}

export const blogPosts: BlogPost[] = [...december30BlogPosts, ...november23BlogPosts, ...november24BlogPosts, ...november22BlogPosts, ...november21BlogPosts, ...november20BlogPosts, ...november19BlogPosts, ...november18BlogPosts, ...november17BlogPosts, ...november16BlogPosts, ...november11BlogPosts, ...november10BlogPosts, ...november09BlogPosts, ...november08BlogPosts, ...november07BlogPosts, ...november06BlogPosts, ...november05BlogPosts, ...november04BlogPosts, ...november03BlogPosts, ...november01BlogPosts, ...october22BlogPosts, ...october27BlogPosts, ...october12BlogPosts, ...legacyBlogPosts].map((post) => ({
  ...post,
  thumbnail: post.thumbnail || workflowImage(post.slug)
}));
export const researchPosts: ResearchPost[] = [
  ...november17ResearchPosts,
  ...november19ResearchPosts,
  ...november20ResearchPosts,
  ...november23ResearchPosts, ...november24ResearchPosts, ...november22ResearchPosts,
  ...november21ResearchPosts,
  ...november18ResearchPosts,
  ...november16ResearchPosts,
  ...november11ResearchPosts, ...november10ResearchPosts, ...november09ResearchPosts, ...november08ResearchPosts, ...november07ResearchPosts, ...november06ResearchPosts, ...november05ResearchPosts, ...november04ResearchPosts, ...november03ResearchPosts, ...november01ResearchPosts,
  ...october22ResearchPosts.map((post) => ({ ...post, readTime: post.readTime || '8 min read' })),
  ...october27ResearchPosts.map((post) => ({ ...post, readTime: post.readTime || '8 min read' })),
  ...october12ResearchPosts.map((post) => ({ ...post, readTime: post.readTime || '12 min read' })),
  ...legacyResearchPosts.map(enrichLegacyResearch)
];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return blogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return researchPosts.find((post) => post.slug === slug); }
