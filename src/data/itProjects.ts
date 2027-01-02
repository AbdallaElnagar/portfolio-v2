// IT case files: real company work, written without sensitive internal details
// (no usernames, internal addresses, schedules, layouts or client data).
import type { PortfolioProject } from '../lib/supabase';

export const itProjects: PortfolioProject[] = [
  {
    "id": "it-active-directory-gpo",
    "track": "it",
    "title": "Active Directory & Group Policy Administration",
    "shortDescription": "Administering users, groups and policies in a Windows domain environment.",
    "longDescription": "Day-to-day administration of the company Windows domain: user and group lifecycle, organizational units, and Group Policy settings applied consistently across workstations. Work is documented and kept least-privilege, without exposing internal account details publicly.",
    "image": "",
    "images": [],
    "technologies": [
      "Windows Server",
      "Active Directory",
      "Group Policy (GPO)",
      "PowerShell"
    ],
    "category": "Identity & Access",
    "featured": true,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "User and group lifecycle management",
      "Organizational units and access structure",
      "Group Policy configuration and troubleshooting",
      "Least-privilege access reviews"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "Keeping access consistent as staff and roles change"
    ],
    "solutions": [
      "Structured groups and policies instead of one-off permissions"
    ],
    "published": true
  },
  {
    "id": "it-dns-dhcp",
    "track": "it",
    "title": "DNS & DHCP Services",
    "shortDescription": "Keeping name resolution and address assignment reliable for the office network.",
    "longDescription": "Administration and troubleshooting of internal DNS and DHCP services so workstations reliably obtain addresses and resolve internal and external names. Includes scope and reservation hygiene and diagnosing client-side resolution problems.",
    "image": "",
    "images": [],
    "technologies": [
      "Windows Server",
      "DNS",
      "DHCP",
      "TCP/IP"
    ],
    "category": "Network Services",
    "featured": true,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "DHCP scopes and reservations",
      "Internal DNS records and resolution checks",
      "Client connectivity troubleshooting"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "Intermittent client connectivity complaints"
    ],
    "solutions": [
      "Checking address assignment and name resolution end to end before changing settings"
    ],
    "published": true
  },
  {
    "id": "it-veeam-backup",
    "track": "it",
    "title": "Backup & Recovery with Veeam",
    "shortDescription": "Backup jobs and recovery readiness for company systems and data.",
    "longDescription": "Operating backup and recovery routines with Veeam: monitoring job results, investigating failures, and keeping restore options ready so company data can be recovered when needed. No internal schedules, paths or data details are published.",
    "image": "",
    "images": [],
    "technologies": [
      "Veeam",
      "Windows Server",
      "Backup",
      "Restore"
    ],
    "category": "Backup & Recovery",
    "featured": true,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "Backup job monitoring",
      "Failure investigation and reruns",
      "Restore readiness checks"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "A backup is only useful if a restore works"
    ],
    "solutions": [
      "Treating restore verification as part of the backup routine"
    ],
    "published": true
  },
  {
    "id": "it-microsoft-365",
    "track": "it",
    "title": "Microsoft 365 Administration",
    "shortDescription": "Users, licenses and everyday Microsoft 365 administration and support.",
    "longDescription": "Microsoft 365 tenant administration covering user accounts, license assignment, and support for Exchange Online, Teams and SharePoint, with attention to access control and account security.",
    "image": "",
    "images": [],
    "technologies": [
      "Microsoft 365",
      "Entra ID",
      "Exchange Online",
      "Teams",
      "SharePoint"
    ],
    "category": "Microsoft 365",
    "featured": true,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "User provisioning and license assignment",
      "Exchange Online, Teams and SharePoint support",
      "Account security and access checks"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "Balancing quick onboarding with correct access"
    ],
    "solutions": [
      "Consistent provisioning steps and license tracking"
    ],
    "published": true
  },
  {
    "id": "it-vlan-acl",
    "track": "it",
    "title": "Network Segmentation \u2014 VLANs & ACLs",
    "shortDescription": "Segmenting the network with VLANs and access control lists.",
    "longDescription": "Network segmentation work using VLANs and access control lists to separate traffic by function and limit unnecessary access between segments, alongside routing, switching and VPN troubleshooting.",
    "image": "",
    "images": [],
    "technologies": [
      "VLANs",
      "ACLs",
      "Switching",
      "Routing",
      "VPN"
    ],
    "category": "Networking",
    "featured": false,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "VLAN design and configuration",
      "ACL rules between segments",
      "Routing and switching troubleshooting"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "Separating traffic without breaking daily work"
    ],
    "solutions": [
      "Segmenting by function and validating access after each change"
    ],
    "published": true
  },
  {
    "id": "it-cctv",
    "track": "it",
    "title": "CCTV Systems Support",
    "shortDescription": "Installation support, monitoring and troubleshooting of CCTV systems.",
    "longDescription": "Support for company CCTV systems: camera and recorder checks, network connectivity for IP cameras, and troubleshooting recording and viewing problems. No camera locations or internal layouts are published.",
    "image": "",
    "images": [],
    "technologies": [
      "CCTV",
      "NVR / DVR",
      "IP Cameras",
      "Network Troubleshooting"
    ],
    "category": "CCTV",
    "featured": false,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "Camera and recorder health checks",
      "IP camera network troubleshooting",
      "Recording and playback issue resolution"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "Finding whether a fault is camera, recorder or network"
    ],
    "solutions": [
      "Testing each layer in order instead of guessing"
    ],
    "published": true
  },
  {
    "id": "it-internal-support",
    "track": "it",
    "title": "Internal IT Support & Workstation Troubleshooting",
    "shortDescription": "Internal support for staff workstations, printers and network issues.",
    "longDescription": "Internal IT support for company staff: diagnosing workstation, printer, application and network problems, preparing devices for new users, and documenting recurring issues so they are solved faster next time.",
    "image": "",
    "images": [],
    "technologies": [
      "Windows",
      "Hardware Troubleshooting",
      "Network Troubleshooting",
      "IT Support"
    ],
    "category": "IT Support",
    "featured": false,
    "liveDemo": "",
    "github": "",
    "frontendRepo": null,
    "backendRepo": null,
    "features": [
      "Workstation and printer troubleshooting",
      "Device preparation for staff",
      "Network and application issue diagnosis"
    ],
    "badge": "Alsafa Contracting",
    "challenges": [
      "The same issues recurring across devices"
    ],
    "solutions": [
      "Documenting fixes and standardizing device setup"
    ],
    "published": true
  }
];
