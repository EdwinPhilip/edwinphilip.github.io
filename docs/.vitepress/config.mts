import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'Edwin Philip',
  description: 'Engineering leadership, platform engineering and public learning notes',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: 'https://edwinphilip.github.io/' },
  head: [
    ['meta', { name: 'theme-color', content: '#0c766f' }],
    ['meta', { name: 'author', content: 'Edwin Philip' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Edwin Philip',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guides', link: '/guides/' },
      { text: 'Experience', link: '/#experience', activeMatch: '/#experience$' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/EdwinPhilip', ariaLabel: 'GitHub profile' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/edwin-philip-sudo/', ariaLabel: 'LinkedIn profile' }
    ],
    sidebar: {
      '/projects/launchpad': [
        { text: 'Launchpad', items: [
          { text: 'Overview', link: '/projects/launchpad' },
          { text: 'Architecture', link: '/projects/launchpad/architecture' },
          { text: 'Project features', link: '/projects/launchpad/features' },
          { text: 'Delivery profiles', link: '/projects/launchpad/delivery-profiles' },
        ] },
        { text: 'Onboarding journey', items: [
          { text: 'Start an onboarding', link: '/projects/launchpad/journey/start-an-onboarding' },
          { text: 'Follow your project', link: '/projects/launchpad/journey/follow-your-project' },
          { text: 'Discover and clarify', link: '/projects/launchpad/journey/discover-and-clarify' },
          { text: 'Review and approve the plan', link: '/projects/launchpad/journey/review-and-approve' },
          { text: 'Build and deliver', link: '/projects/launchpad/journey/build-and-deliver' },
        ] },
      ],
      '/guides/': [
        { text: 'Getting Started', collapsed: false, items: [
          { text: 'Knowledge Base', link: '/guides/' }
        ] },
        { text: 'Module 1 · Networking Fundamentals', link: '/guides/networking/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/networking/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. HTTPS request lifecycle', link: '/guides/networking/q1' },
            { text: '2. TCP fundamentals', link: '/guides/networking/q2' },
            { text: '3. DNS internals', link: '/guides/networking/q3' },
            { text: '4. TLS and PKI', link: '/guides/networking/q4' },
            { text: '5. Load balancers and proxies', link: '/guides/networking/q5' },
            { text: '6. CIDR, routing and NAT', link: '/guides/networking/q6' },
            { text: '7. Kubernetes and GKE networking', link: '/guides/networking/q7' },
            { text: '8. Production troubleshooting', link: '/guides/networking/q8' },
          ] },
        ] },
        { text: 'Module 2 · Linux Internals', link: '/guides/linux-internals/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/linux-internals/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Processes & scheduling', link: '/guides/linux-internals/q1' },
            { text: '2. Virtual memory', link: '/guides/linux-internals/q2' },
            { text: '3. Cgroups & OOM', link: '/guides/linux-internals/q3' },
            { text: '4. CPU quotas & PSI', link: '/guides/linux-internals/q4' },
            { text: '5. Storage & durability', link: '/guides/linux-internals/q5' },
            { text: '6. File descriptors & epoll', link: '/guides/linux-internals/q6' },
            { text: '7. Incident investigation', link: '/guides/linux-internals/q7' },
          ] },
          { text: 'Hands-on labs', link: '/guides/linux-internals/labs' },
          { text: 'Advanced FAQs', link: '/guides/linux-internals/follow-ups' },
        ] },
        { text: 'Module 3 · Kubernetes Architecture', link: '/guides/kubernetes/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/kubernetes/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Architecture', link: '/guides/kubernetes/q1' },
            { text: '2. Deployment lifecycle', link: '/guides/kubernetes/q2' },
            { text: '3. etcd and Raft', link: '/guides/kubernetes/q3' },
            { text: '4. Controllers and operators', link: '/guides/kubernetes/q4' },
            { text: '5. Scheduler', link: '/guides/kubernetes/q5' },
            { text: '6. Workload controllers', link: '/guides/kubernetes/q6' },
            { text: '7. Resources and QoS', link: '/guides/kubernetes/q7' },
            { text: '8. Probes and lifecycle', link: '/guides/kubernetes/q8' },
            { text: '9. CSI and storage', link: '/guides/kubernetes/q9' },
            { text: '10. Autoscaling', link: '/guides/kubernetes/q10' },
            { text: '11. Security and admission', link: '/guides/kubernetes/q11' },
            { text: '12. Upgrades and troubleshooting', link: '/guides/kubernetes/q12' },
          ] },
          { text: 'Hands-on labs', link: '/guides/kubernetes/labs' },
          { text: 'Advanced FAQs', link: '/guides/kubernetes/follow-ups' },
        ] },
        { text: 'Module 4 · Terraform', link: '/guides/terraform/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/terraform/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Terraform fundamentals', link: '/guides/terraform/q1' },
            { text: '2. Dependency graph and planning', link: '/guides/terraform/q2' },
            { text: '3. HCL and resource identity', link: '/guides/terraform/q3' },
            { text: '4. State and remote backends', link: '/guides/terraform/q4' },
            { text: '5. Modules and providers', link: '/guides/terraform/q5' },
            { text: '6. Terraform on AWS', link: '/guides/terraform/q6' },
            { text: '7. Terraform on Google Cloud', link: '/guides/terraform/q7' },
            { text: '8. Import and refactoring', link: '/guides/terraform/q8' },
            { text: '9. Drift and recovery', link: '/guides/terraform/q9' },
            { text: '10. Security, secrets and policy', link: '/guides/terraform/q10' },
            { text: '11. CI/CD and Atlantis', link: '/guides/terraform/q11' },
            { text: '12. Enterprise platform design', link: '/guides/terraform/q12' },
          ] },
          { text: 'Hands-on labs', link: '/guides/terraform/labs' },
          { text: 'Advanced FAQs', link: '/guides/terraform/follow-ups' },
        ] },
        { text: 'Module 5 · Google Cloud', link: '/guides/gcp/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/gcp/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Resource hierarchy', link: '/guides/gcp/q1' },
            { text: '2. IAM and workload identity', link: '/guides/gcp/q2' },
            { text: '3. VPC, Shared VPC and firewall', link: '/guides/gcp/q3' },
            { text: '4. NAT, DNS and load balancing', link: '/guides/gcp/q4' },
            { text: '5. Compute Engine and MIGs', link: '/guides/gcp/q5' },
            { text: '6. Storage, artifacts and data', link: '/guides/gcp/q6' },
            { text: '7. Observability and SLOs', link: '/guides/gcp/q7' },
            { text: '8. Architecture and recovery', link: '/guides/gcp/q8' },
          ] },
          { text: 'Hands-on labs', link: '/guides/gcp/labs' },
          { text: 'Advanced FAQs', link: '/guides/gcp/follow-ups' },
        ] },
        { text: 'Module 6 · GKE Operations', link: '/guides/gke/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/gke/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Architecture and control plane', link: '/guides/gke/q1' },
            { text: '2. Node pools and scheduling', link: '/guides/gke/q2' },
            { text: '3. VPC-native networking', link: '/guides/gke/q3' },
            { text: '4. Ingress, Gateway and NEGs', link: '/guides/gke/q4' },
            { text: '5. Security and workload identity', link: '/guides/gke/q5' },
            { text: '6. CSI storage and StatefulSets', link: '/guides/gke/q6' },
            { text: '7. Autoscaling and QoS', link: '/guides/gke/q7' },
            { text: '8. Upgrades and incidents', link: '/guides/gke/q8' },
          ] },
          { text: 'Hands-on labs', link: '/guides/gke/labs' },
          { text: 'Advanced FAQs', link: '/guides/gke/follow-ups' },
        ] },
        { text: 'Module 7 · Cloud Reliability', link: '/guides/reliability/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/reliability/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. SLIs, SLOs and error budgets', link: '/guides/reliability/q1' },
            { text: '2. High availability and zones', link: '/guides/reliability/q2' },
            { text: '3. Backpressure and retries', link: '/guides/reliability/q3' },
            { text: '4. Transaction correctness', link: '/guides/reliability/q4' },
            { text: '5. Multi-region and disaster recovery', link: '/guides/reliability/q5' },
            { text: '6. Peak capacity and load testing', link: '/guides/reliability/q6' },
            { text: '7. Cache and data resilience', link: '/guides/reliability/q7' },
            { text: '8. Incident command and game days', link: '/guides/reliability/q8' },
          ] },
          { text: 'Seven hands-on labs', link: '/guides/reliability/labs' },
          { text: 'Advanced FAQs', link: '/guides/reliability/follow-ups' },
        ] },
        { text: 'Module 8 · Platform Engineering', link: '/guides/platform-engineering/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/platform-engineering/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. CI/CD and trusted builds', link: '/guides/platform-engineering/q1' },
            { text: '2. GitOps and Argo CD', link: '/guides/platform-engineering/q2' },
            { text: '3. Progressive delivery', link: '/guides/platform-engineering/q3' },
            { text: '4. Supply-chain security', link: '/guides/platform-engineering/q4' },
            { text: '5. Identities and secrets', link: '/guides/platform-engineering/q5' },
            { text: '6. Developer platforms', link: '/guides/platform-engineering/q6' },
            { text: '7. Platform observability', link: '/guides/platform-engineering/q7' },
            { text: '8. Multi-cluster governance', link: '/guides/platform-engineering/q8' },
          ] },
          { text: 'Eight hands-on labs', link: '/guides/platform-engineering/labs' },
          { text: 'Advanced FAQs', link: '/guides/platform-engineering/follow-ups' },
        ] },
        { text: 'Module 9 · Python & Shell Automation', link: '/guides/python-automation/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/python-automation/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Python structures and deduplication', link: '/guides/python-automation/q1' },
            { text: '2. JSON, logs and CSV', link: '/guides/python-automation/q2' },
            { text: '3. Timestamps and batching', link: '/guides/python-automation/q3' },
            { text: '4. APIs and pagination', link: '/guides/python-automation/q4' },
            { text: '5. CLI automation and testing', link: '/guides/python-automation/q5' },
            { text: '6. Shell, jq and awk', link: '/guides/python-automation/q6' },
          ] },
          { text: 'Six practical labs', link: '/guides/python-automation/labs' },
          { text: '36 advanced FAQs', link: '/guides/python-automation/follow-ups' },
        ] },
        { text: 'Module 10 · AI-Assisted Engineering', link: '/guides/ai-assisted-engineering/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/ai-assisted-engineering/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. ADE fundamentals and boundaries', link: '/guides/ai-assisted-engineering/q1' },
            { text: '2. Coding problem approach', link: '/guides/ai-assisted-engineering/q2' },
            { text: '3. Plan phase', link: '/guides/ai-assisted-engineering/q3' },
            { text: '4. Build phase', link: '/guides/ai-assisted-engineering/q4' },
            { text: '5. Independent review', link: '/guides/ai-assisted-engineering/q5' },
            { text: '6. Worked Plan–Build–Review example', link: '/guides/ai-assisted-engineering/q6' },
            { text: '7. Multi-file agent workflows', link: '/guides/ai-assisted-engineering/q7' },
            { text: '8. Safety and practice', link: '/guides/ai-assisted-engineering/q8' },
          ] },
          { text: 'Eight hands-on labs', link: '/guides/ai-assisted-engineering/labs' },
          { text: '40 advanced FAQs', link: '/guides/ai-assisted-engineering/follow-ups' },
        ] },
        { text: 'Module 11 · Jenkins Operations', link: '/guides/jenkins/', collapsed: true, items: [
          { text: 'Overview', link: '/guides/jenkins/' },
          { text: 'Chapters', collapsed: false, items: [
            { text: '1. Controller, agents and queue', link: '/guides/jenkins/q1' },
            { text: '2. Pipeline and CPS execution', link: '/guides/jenkins/q2' },
            { text: '3. Multibranch and SCM security', link: '/guides/jenkins/q3' },
            { text: '4. Kubernetes ephemeral agents', link: '/guides/jenkins/q4' },
            { text: '5. Docker builds and caching', link: '/guides/jenkins/q5' },
            { text: '6. Shared Libraries', link: '/guides/jenkins/q6' },
            { text: '7. Credentials and trust boundaries', link: '/guides/jenkins/q7' },
            { text: '8. Backups, JCasC and upgrades', link: '/guides/jenkins/q8' },
            { text: '9. Production troubleshooting', link: '/guides/jenkins/q9' },
            { text: '10. Jenkins platform governance', link: '/guides/jenkins/q10' },
          ] },
          { text: 'Eight hands-on labs', link: '/guides/jenkins/labs' },
          { text: '47 advanced FAQs', link: '/guides/jenkins/follow-ups' },
        ] },
      ]
    },
    search: { provider: 'local' },
    footer: { message: 'Practical engineering knowledge, openly shared.', copyright: '© 2026 Edwin Philip' },
    editLink: { pattern: 'https://github.com/EdwinPhilip/EdwinPhilip.github.io/edit/main/docs/:path', text: 'Suggest an improvement' },
    outline: { level: [2, 3], label: 'On this page' }
  }
}))
