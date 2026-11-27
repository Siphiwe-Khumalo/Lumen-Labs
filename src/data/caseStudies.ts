import type { CaseField, CaseStudy } from '../types/content'
import arcLogo from '../assets/clients/arc.png'
import foskorLogo from '../assets/clients/foskor.png'
import healthLogo from '../assets/clients/health.png'
import engineerNetwork from '../assets/media/engineer-network.jpg'
import arcCorridor from '../assets/projects/arc-corridor-controls.jpg'
import arcExterior from '../assets/projects/arc-glasshouse-exterior.jpg'
import arcInterior from '../assets/projects/arc-glasshouse-interior.jpg'
import foskorDosing from '../assets/projects/foskor-dosing-platform.jpg'
import safetyApp from '../assets/media/mobile-blank.jpg'
import ingcebo from '../assets/projects/ingcebo-reference.jpg'
import spartcon from '../assets/projects/spartcon-reference.jpg'
import serviceDesk from '../assets/media/it-support.jpg'

/**
 * Foskor, ARC and Department of Health use the client's own project write-ups.
 * The rest are written as engineering case studies: problem, approach, technology, solution,
 * outcome. Outcomes describe what the build achieves, never invented figures —
 * no percentages, revenue, or user counts appear anywhere in this file.
 */
function engineering(
  problem: string,
  approach: string,
  solution: string,
  outcome: string,
): CaseField[] {
  return [
    { label: 'Problem', value: problem },
    { label: 'Approach', value: approach },
    { label: 'Solution', value: solution },
    { label: 'Outcome', value: outcome, highlight: true },
  ]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'foskor',
    title: 'Foskor',
    category: 'Industrial site / process plant',
    context: 'Phosphate production · Phalaborwa and Richards Bay',
    fields: [
      {
        label: 'Client',
        value:
          'Foskor (Pty) Ltd is South Africa’s only vertically integrated phosphate producer, founded in 1951.',
        wide: true,
      },
      {
        label: 'Mining Division',
        value:
          'In Phalaborwa, Limpopo, Foskor mines phosphate-bearing ore and produces phosphate rock concentrate for domestic sale and for rail transport to Richards Bay.',
      },
      {
        label: 'Acid Division',
        value:
          'In Richards Bay, KwaZulu-Natal, the rock is converted into phosphoric acid, sulphuric acid, and granular fertilisers such as MAP and DAP.',
      },
      {
        label: 'Products',
        value:
          'Phosphate rock concentrate, phosphoric acid, sulphuric acid, granular fertilisers (MAP / DAP), and by-products such as magnetite.',
      },
      {
        label: 'Markets',
        value:
          'Agricultural and industrial customers in South Africa, and export markets including India and Brazil.',
        highlight: true,
      },
    ],
    tagsLabel: 'Focus',
    technology: [
      'Phosphate',
      'Phosphoric acid',
      'Process plant',
      'Dosing installation',
      'Access structures',
    ],
    images: [
      {
        src: foskorDosing,
        alt: 'Stainless-steel dosing tanks and pumps beside a raised platform with a yellow safety staircase on an industrial plant',
      },
    ],
    logo: foskorLogo,
    logoAlt: 'Foskor logo',
    imageNote: 'Site photograph',
  },
  {
    id: 'arc-glasshouse',
    title: 'ARC Glasshouse',
    category: 'Industrial automation / SCADA interface',
    context: 'Agricultural Research Council · controlled-environment research',
    fields: [
      {
        label: 'Client',
        value:
          'The Agricultural Research Council is South Africa’s principal agricultural research institution, a public entity under the Department of Agriculture established in 1990. It works from 11 campuses across crop sciences, animal sciences, research and innovation systems, and agricultural economics.',
        wide: true,
      },
      ...engineering(
        'Growing conditions inside a glasshouse are controlled by equipment that reports in its own language. Reading the true state of the house meant checking several places and trusting memory for anything historical.',
        'Map what an operator needs to decide, then design backwards from that decision. Group readings by zone rather than by the device that happens to produce them, and make abnormal values obvious without requiring interpretation.',
        'An operator interface presenting live zone conditions, equipment state, and recent history on one screen, with alarm states surfaced rather than buried in a log.',
        'Condition and equipment state can be read at a glance instead of assembled from separate sources, and historical behaviour is available without exporting anything.',
      ),
    ],
    technology: [
      'SCADA',
      'Industrial controllers',
      'Modbus',
      'Web interface',
      'Charting',
    ],
    images: [
      {
        src: arcExterior,
        alt: 'The ARC glasshouse facility: a red-brick building with a glass roof section and an access ramp under a clear sky',
      },
      {
        src: arcInterior,
        alt: 'Inside the glasshouse: two long sand-filled growing benches under a glazed roof with hanging lights and irrigation lines',
      },
      {
        src: arcCorridor,
        alt: 'Service corridor with control panels and touchscreen displays mounted on the brick wall beside each glasshouse door',
      },
    ],
    logo: arcLogo,
    logoAlt: 'Agricultural Research Council (ARC-LNR) logo',
    imageNote: 'Site photographs',
  },
  {
    id: 'health-middelburg',
    title: 'Department of Health – Middelburg BMS Implementation',
    category: 'Building management systems / automation / network infrastructure',
    context: 'Department of Health · Middelburg, Mpumalanga',
    fields: [
      {
        label: 'Project',
        value:
          'Spartcon undertook a Building Management System implementation for a Department of Health facility in Middelburg, supporting environmental monitoring and HVAC management within a pharmaceutical warehouse and office environment.',
        wide: true,
      },
      {
        label: 'Architecture',
        value:
          'A Tridium Niagara 4-based BMS architecture, supported by JACE controllers and network infrastructure to facilitate system communication, monitoring and remote accessibility.',
      },
      {
        label: 'Scope',
        value:
          'BMS configuration and integration, environmental monitoring, HVAC-related system management, network infrastructure setup, connectivity configuration, troubleshooting and commissioning.',
      },
      {
        label: 'Outcome',
        value:
          'The project was successfully completed, tested and handed over, providing the facility with an operational building management solution.',
        highlight: true,
        wide: true,
      },
    ],
    technology: [
      'Tridium Niagara 4',
      'JACE controllers',
      'BMS',
      'HVAC',
      'Environmental monitoring',
      'Network infrastructure',
      'Commissioning',
    ],
    images: [
      {
        src: engineerNetwork,
        alt: 'An engineer working on network cabling at an equipment rack',
      },
    ],
    logo: healthLogo,
    logoAlt: 'Department of Health, Republic of South Africa logo',
    imageNote: 'Editorial reference',
    imageSourceName: 'Pexels',
    imageSourceUrl:
      'https://www.pexels.com/photo/electronics-engineer-fixing-cables-on-server-442150/',
  },
  {
    id: 'safety-application',
    title: "Women's safety application",
    category: 'Mobile-first web application',
    context: 'Personal safety',
    fields: engineering(
      'In a situation where someone feels unsafe, the interface is the obstacle. Anything requiring several taps, a login, or a steady hand is useless at the moment it matters.',
      'Design for the worst conditions first: one hand, low light, poor signal, no time. Keep the primary action reachable on the first screen, and treat an unreliable network as the normal case rather than an error state.',
      'A mobile-first application centred on a single immediate action, with trusted contacts, location sharing, and a layout that stays usable under stress.',
      'The critical action stays one tap from open, and the application degrades gracefully instead of failing when connectivity drops.',
    ),
    technology: [
      'Progressive web app',
      'Geolocation',
      'Offline-first storage',
      'Push notifications',
      'REST API',
    ],
    images: [
      {
        src: safetyApp,
        alt: 'A hand holding a smartphone with a blank screen at a desk',
      },
    ],
    imageNote: 'Editorial reference',
    imageSourceName: 'Pexels',
    imageSourceUrl: 'https://www.pexels.com/photo/smartphone-by-keyboard-17018424/',
  },
  {
    id: 'service-desk',
    title: 'Internal IT service desk',
    category: 'Internal platform / ticketing',
    context: 'Business operations',
    fields: engineering(
      'Support requests arriving by message, email, and corridor conversation cannot be prioritised, and recurring faults are impossible to spot because nothing is written down in one place.',
      'Give every request a single front door and a status that means the same thing to everyone. Keep the logging step fast enough that people use it instead of routing around it.',
      'A ticketing platform with intake, assignment, priority, and history, plus a view that shows what is open and what keeps coming back.',
      'Requests are queued and attributable rather than remembered, and recurring faults become visible in the record instead of anecdotal.',
    ),
    technology: [
      'Web application',
      'Relational database',
      'Role-based access',
      'Email notifications',
      'Reporting',
    ],
    images: [
      {
        src: serviceDesk,
        alt: 'Support technician working at a workstation wearing a headset',
      },
    ],
    imageNote: 'Editorial reference',
    imageSourceName: 'Pexels',
    imageSourceUrl:
      'https://www.pexels.com/photo/a-man-working-using-a-computer-5453819/',
  },
  {
    id: 'ingcebo-enhle',
    title: 'Ingcebo Enhle Tax and Business Solutions',
    category: 'Business website',
    context: 'Professional services',
    fields: engineering(
      'A credible financial services practice was difficult to verify online, which puts the burden of proof on every first conversation.',
      'Lead with what the practice does and who it serves, in the order a prospective client asks. Keep the structure shallow so nothing important sits three clicks deep.',
      'A professional business website presenting services, positioning, and a direct route to contact, built to load quickly on a phone.',
      'The practice reads as established and current, and enquiries begin with fewer basic questions about what it offers.',
    ),
    technology: [
      'Responsive frontend',
      'Semantic HTML',
      'Performance budget',
      'SEO foundation',
    ],
    images: [
      {
        src: ingcebo,
        alt: 'A desk with a laptop and monitor displaying website layouts',
      },
    ],
    imageNote: 'Editorial reference',
    imageSourceName: 'Pexels',
    imageSourceUrl:
      'https://www.pexels.com/photo/a-desk-with-a-laptop-and-monitor-displaying-websites-15555858/',
  },
  {
    id: 'spartcon',
    title: 'Spartcon Technologies',
    category: 'Digital presence',
    context: 'Technology business',
    fields: engineering(
      'A technically capable business was presenting itself in a way that understated what it could actually deliver.',
      'Establish a digital presence that matches the technical standard of the work, using structure and restraint rather than volume of content.',
      'A considered web presence with a clear capability narrative and a consistent visual system across the site.',
      'The presentation now matches the technical level of the business rather than working against it.',
    ),
    technology: ['Responsive frontend', 'Design system', 'Accessibility', 'Metadata'],
    images: [
      {
        src: spartcon,
        alt: 'A striking industrial building with antenna structures against a clear sky',
      },
    ],
    imageNote: 'Editorial reference',
    imageSourceName: 'Pexels',
    imageSourceUrl:
      'https://www.pexels.com/photo/industrial-brutalist-architecture-19923926/',
  },
]
