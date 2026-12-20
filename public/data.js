const portals = [
 {id:"library",name:"Medical Library",group:"Knowledge & information services",icon:"▤",color:"teal",summary:"Catalogue, circulation, electronic resources, repository and research support.",duties:["Manage catalogue and holdings metadata","Maintain journal and e-resource discovery links","Handle membership, circulation and document requests","Support literature searches and evidence services","Deposit approved scholarly outputs in repositories"],workflow:["Register library and nominate administrator","Import catalogue and repository metadata","Configure licensed-resource access routes","Receive and process user requests","Record service outcomes and usage indicators"]},
 {id:"researcher",name:"Researcher / Faculty",group:"Research creation and delivery",icon:"♙",color:"blue",summary:"Research profile, research idea, proposal, projects, support requests, outputs and collaboration.",duties:["Maintain verified researcher profile and affiliation","Create research idea and proposal records","Submit protocols and supporting metadata for institutional review","Track projects, grants, milestones and outputs","Request library, methodology, funding and publication support"],workflow:["Create or claim researcher profile and identifiers","Develop research idea and review existing evidence","Prepare proposal and submit to institutional office","Respond to institutional, ethics and funder comments","Conduct approved project and update milestones","Record publications, datasets and impact"]},
 {id:"institution",name:"Institution / Medical College",group:"Institutional administration",icon:"⌂",color:"blue",summary:"Institution profile, nodal officers, local review, staff, source records and reporting.",duties:["Maintain verified institutional profile","Nominate nodal officers and data stewards","Validate researcher affiliations and project metadata","Authorise participation and metadata-sharing scope","Review local research administration and reports"],workflow:["Register institution and submit participation request","Verify identity, type, location and official contacts","Nominate nodal officer, librarian, research and IT contacts","Approve data inventory, purposes and roles","Connect approved local systems and validate metadata","Review data quality, access and performance reports"]},
 {id:"governance",name:"Governance / State Coordination",group:"Governance and programme oversight",icon:"⬡",color:"violet",summary:"State coordination, standards, institutional participation, programme oversight and aggregate reporting.",duties:["Maintain coordination and participation register","Review standards and interoperability recommendations","Coordinate institutional readiness and capacity building","Review aggregate programme indicators and risks","Escalate policy matters to competent authorities"],workflow:["Establish approved governance arrangements","Define participation criteria and operating procedures","Review institutional onboarding and readiness","Coordinate standards and training","Review aggregate progress and risks","Submit recommendations to competent authorities"]},
 {id:"funding",name:"Funding Agency",group:"Research finance and grants",icon:"₹",color:"gold",summary:"Funding calls, applications, screening, award metadata, grant milestones and financial reporting.",duties:["Publish funding call metadata","Receive proposals through authorised channels","Record eligibility and screening status","Track award references and milestones","Provide authorised grant-status information"],workflow:["Publish opportunity and eligibility metadata","Receive proposal reference","Complete administrative screening","Route for scientific assessment","Record funding decision and conditions","Track milestones and closure"]},
 {id:"monitoring",name:"Monitoring & Evaluation",group:"Performance and accountability",icon:"◷",color:"teal",summary:"Project milestones, deliverables, progress evidence, outcomes, risks and evaluation reports.",duties:["Maintain approved monitoring indicators","Review project milestone submissions","Record evidence and progress status","Flag delays, risks and missing reports","Prepare aggregate programme reports"],workflow:["Configure indicators and reporting schedule","Receive progress submission","Check evidence completeness","Record review comments and status","Escalate delays or exceptions","Prepare periodic evaluation report"]},
 {id:"ethics",name:"Ethics Committee / IEC",group:"Independent ethics review",icon:"⚖",color:"violet",summary:"Ethics submission intake, completeness tracking, review references and decision records.",duties:["Receive authorised ethics submission metadata","Check administrative completeness","Route through committee procedure","Record decision reference and validity","Track amendments and continuing review"],workflow:["Receive protocol submission reference","Check completeness and required documents","Assign review pathway under committee SOP","Record meeting and committee decision","Notify authorised submitter","Track amendments and study closure"]},
 {id:"clinical",name:"Clinical Trial / Regulatory Liaison",group:"Trial and regulatory information",icon:"✚",color:"blue",summary:"Trial registry references, protocol metadata, regulatory status and authorised study tracking.",duties:["Maintain trial registry references","Track approved protocol metadata and study status","Link competent authority records where permitted","Monitor registry updates and data quality","Provide authorised status reporting"],workflow:["Create trial record and registry reference","Validate protocol identifiers and affiliation","Record competent authority status reference","Update approved status and amendments","Monitor authorised study milestones","Record results and close-out references"]},
 {id:"infrastructure",name:"Laboratory / Infrastructure",group:"Research facilities and equipment",icon:"⚙",color:"gold",summary:"Facilities, laboratory capabilities, equipment inventory and authorised utilisation.",duties:["Maintain laboratory and facility profiles","Record equipment and service availability","Manage authorised facility requests","Track maintenance and utilisation","Publish discoverable capability information"],workflow:["Register facility and responsible unit","Create verified equipment inventory","Define access and safety requirements","Review facility requests","Record utilisation and maintenance","Submit capability report"]},
 {id:"data",name:"Research Data Steward",group:"Research data governance",icon:"◫",color:"teal",summary:"Data management plans, metadata, repository links, access conditions and retention.",duties:["Review data management plan metadata","Maintain dataset descriptions and identifiers","Record repository and access conditions","Support FAIR-aligned metadata and provenance","Track retention and access reviews"],workflow:["Receive data-management plan reference","Review data categories and stewardship roles","Record repository and access conditions","Check applicable consent and permissions","Track deposit and preservation","Document approved reuse and closure"]},
 {id:"partner",name:"National / External Partner Body",group:"Authorised external ecosystem",icon:"⌘",color:"blue",summary:"Controlled exchange of approved metadata with national, state and international services.",duties:["Maintain partner service profile","Review data exchange purpose and scope","Configure authorised interface and mapping","Monitor exchange quality","Record agreements and permissions"],workflow:["Register partner and contact","Define use case and data-owner permission","Agree metadata profile and scope","Complete technical and security testing","Enable approved connection","Review access and service performance"]},
 {id:"admin",name:"System Administrator",group:"Platform operations and access control",icon:"⚙",color:"violet",summary:"User provisioning, roles, institution onboarding, configuration and audit review.",duties:["Manage users through verified identity systems","Assign approved roles and institution scopes","Configure services and system settings","Review audit events and security alerts","Coordinate backup, incident and releases"],workflow:["Verify administrator authority","Configure institution and role catalogue","Provision users through identity provider","Apply least-privilege access and MFA","Review audit and security records","Approve releases and access recertification"]},
 {id:"cmrems",name:"CMREMS – Medical Research Events",group:"Academic events & research dissemination",icon:"▣",color:"violet",summary:"Dedicated workplace for medical conferences, CME programmes, seminars, symposiums, workshops, abstract review, speakers, participant registration, attendance and certificates.",duties:["Create, schedule and publish institutional academic and medical research events","Manage participant registration, capacity and event communications","Receive abstracts and research papers for scientific peer review","Coordinate speakers, scientific sessions and workshop programmes","Verify attendance using QR-ready registration tokens","Issue digital certificate records and prepare institutional event reports"],workflow:["Register participating institution and assign CMREMS event administrators","Create event profile, dates, venue, programme and registration rules","Publish event and manage participant registrations","Receive abstracts and assign authorised scientific reviewers","Coordinate speakers, sessions and workshop enrolment","Verify participant attendance and completion","Issue certificates and review event participation reports"]},
];


const hrisModules = [
  {
    "n": "01",
    "cluster": "I",
    "title": "Institutional Research Profile Management",
    "lead": "Institutional Nodal Officer / Research Office",
    "summary": "Maintains the verified institutional identity, research capacity and approved institutional metadata.",
    "functions": [
      "Institution profile, legal type, location and official contacts",
      "Departments, centres, research units and institutional affiliations",
      "Research strengths, thematic areas, facilities and capability statements",
      "Nodal officers, source owners, verification status and last-updated date"
    ],
    "workflow": [
      "Register institution and submit participation request",
      "Verify identity, legal type and authorised contacts",
      "Map departments, research units and capability metadata",
      "Approve public and restricted profile fields",
      "Review and refresh the institutional record"
    ]
  },
  {
    "n": "02",
    "cluster": "I",
    "title": "Researcher and Faculty Management",
    "lead": "Research Office / Faculty Administration",
    "summary": "Maintains researcher identity, affiliation, expertise, roles and verified scholarly information.",
    "functions": [
      "Researcher and faculty profiles with ORCID and other identifiers",
      "Current and previous affiliations, departments and designations",
      "Research interests, expertise, supervision and collaboration areas",
      "Linked publications, projects, grants and approved research outputs"
    ],
    "workflow": [
      "Create or claim a researcher profile",
      "Verify identity and institutional affiliation",
      "Link persistent identifiers and scholarly records",
      "Validate expertise, roles and profile visibility",
      "Review and update profile information periodically"
    ]
  },
  {
    "n": "03",
    "cluster": "I",
    "title": "Research Training and Capacity Building",
    "lead": "Training Unit / Library / Research Office",
    "summary": "Coordinates research training, mentoring, workshops and capacity-development records.",
    "functions": [
      "Training needs assessment and annual training calendar",
      "Workshops on research methods, literature searching and research integrity",
      "Mentoring, supervision and specialist referral directories",
      "Participant registration, attendance, feedback and training outcomes"
    ],
    "workflow": [
      "Identify training needs and target groups",
      "Prepare approved training calendar and learning resources",
      "Register participants and deliver training",
      "Record attendance, feedback and completion",
      "Evaluate learning needs and plan follow-up"
    ]
  },
  {
    "n": "04",
    "cluster": "I",
    "title": "Administrative Human Resource Management",
    "lead": "Institutional Human Resources / Administration",
    "summary": "Links approved workforce and role information needed for research administration while minimising personal data.",
    "functions": [
      "Authorised staff directory and research-support role assignments",
      "Department, designation and service responsibility mapping",
      "Skills and training records relevant to research support",
      "Role changes, access review triggers and approved HR references"
    ],
    "workflow": [
      "Identify minimum HR fields required for the platform",
      "Confirm the authoritative HR source and data owner",
      "Import or link only approved staff metadata",
      "Map staff to authorised roles and institutional units",
      "Review changes and revoke obsolete access"
    ]
  },
  {
    "n": "05",
    "cluster": "II",
    "title": "Research Project and Proposal Management",
    "lead": "Principal Investigator / Institutional Research Office",
    "summary": "Tracks the research lifecycle from idea and proposal preparation through submission, execution and closure.",
    "functions": [
      "Research idea, concept note, proposal and protocol metadata",
      "Proposal reference, submission checklist and version history",
      "Institutional scrutiny, assigned actions and review status",
      "Project plan, milestones, deliverables, amendments and closure"
    ],
    "workflow": [
      "Register research idea and identify a proposal lead",
      "Prepare proposal metadata and required documents",
      "Submit to the authorised institutional office",
      "Record review comments and researcher responses",
      "Activate approved project and monitor milestones",
      "Record outputs, final report and closure"
    ]
  },
  {
    "n": "06",
    "cluster": "II",
    "title": "Research Funding and Grant Management",
    "lead": "Funding / Grants Office and Funding Agency Interfaces",
    "summary": "Provides funding-opportunity discovery and authorised grant administration metadata.",
    "functions": [
      "Funding calls, eligibility criteria, deadlines and funder guidance",
      "Grant application references and administrative screening status",
      "Award references, sanctioned amount metadata and conditions where authorised",
      "Grant milestones, utilisation-report references and closure status"
    ],
    "workflow": [
      "Publish or link verified funding opportunity metadata",
      "Identify suitable calls and eligibility information",
      "Record application reference and submission status",
      "Link authorised award and grant conditions",
      "Track reporting milestones and grant closure"
    ]
  },
  {
    "n": "07",
    "cluster": "II",
    "title": "Research Monitoring and Evaluation",
    "lead": "Monitoring and Evaluation Unit / Institutional Research Office",
    "summary": "Monitors approved project milestones, deliverables, risks, outputs and programme indicators.",
    "functions": [
      "Project milestones, timelines and reporting schedules",
      "Progress reports, deliverable references and supporting evidence",
      "Risk, delay, deviation and corrective-action registers",
      "Institutional and programme-level monitoring dashboards"
    ],
    "workflow": [
      "Configure approved indicators and reporting schedule",
      "Receive progress and milestone submissions",
      "Check completeness of supporting evidence",
      "Record review comments, risks and next actions",
      "Escalate overdue or exceptional items",
      "Prepare periodic monitoring and evaluation reports"
    ]
  },
  {
    "n": "08",
    "cluster": "III",
    "title": "Research Ethics and Regulatory Management",
    "lead": "Independent Ethics Committee / Institutional Ethics Liaison",
    "summary": "Tracks authorised ethics and regulatory workflow metadata without replacing independent committee judgement.",
    "functions": [
      "Protocol submission reference and administrative completeness checklist",
      "Committee identifier, meeting reference and decision metadata",
      "Approval validity, continuing review and amendment tracking",
      "Regulatory submission references and authorised status information"
    ],
    "workflow": [
      "Receive protocol submission reference",
      "Check administrative completeness under applicable SOP",
      "Route materials to the competent committee or authority",
      "Record only authorised decision references and validity dates",
      "Track amendments, continuing review and closure"
    ]
  },
  {
    "n": "09",
    "cluster": "III",
    "title": "Clinical Trial Management",
    "lead": "Clinical Research Unit / Principal Investigator",
    "summary": "Maintains approved trial metadata, registry references and study progress information.",
    "functions": [
      "Trial registration identifiers and protocol metadata",
      "Study sponsor, site and investigator role references",
      "Approved recruitment and milestone summaries where permitted",
      "Regulatory references, amendments, results and close-out status"
    ],
    "workflow": [
      "Create study record and registry reference",
      "Validate protocol, sponsor and site metadata",
      "Record required competent-authority references",
      "Update authorised study status and amendments",
      "Monitor approved milestones and reporting",
      "Record results and close-out references"
    ]
  },
  {
    "n": "10",
    "cluster": "III",
    "title": "Research Infrastructure and Laboratory Management",
    "lead": "Laboratory / Facility Manager",
    "summary": "Maps research facilities, equipment, capabilities, access requirements and maintenance information.",
    "functions": [
      "Laboratory, research centre and facility profiles",
      "Equipment inventory, capability and service availability",
      "Facility booking or access requests and responsible contacts",
      "Maintenance, calibration, utilisation and safety-status metadata"
    ],
    "workflow": [
      "Register facility and responsible unit",
      "Create verified facility and equipment inventory",
      "Define access, safety and operating requirements",
      "Review authorised facility requests",
      "Record maintenance and utilisation",
      "Publish approved capability information"
    ]
  },
  {
    "n": "11",
    "cluster": "III",
    "title": "Research Data Management",
    "lead": "Research Data Steward / Data Protection and IT Teams",
    "summary": "Supports data-management planning, metadata, repository links, access conditions and retention.",
    "functions": [
      "Data management plan metadata and stewardship responsibilities",
      "Dataset description, classification, provenance and persistent identifiers",
      "Repository location, access conditions, licence and reuse information",
      "Retention, preservation, correction and access-review records"
    ],
    "workflow": [
      "Receive data-management plan reference",
      "Classify data and identify data owner / steward",
      "Record metadata, repository and access conditions",
      "Verify permissions, consent and legal / ethics requirements",
      "Track approved deposit and preservation",
      "Review retention and authorised reuse"
    ]
  },
  {
    "n": "12",
    "cluster": "IV",
    "title": "Library and Information Resource Management",
    "lead": "Medical Librarian / Library Administrator",
    "summary": "Connects library catalogues, subscriptions, discovery, circulation and researcher information services.",
    "functions": [
      "Catalogue, holdings, journals, books and electronic resource metadata",
      "Federated discovery and lawful access routing to licensed resources",
      "Membership, circulation, document delivery and inter-library services",
      "Literature search, reference management and library service requests"
    ],
    "workflow": [
      "Register library and nominate authorised administrator",
      "Import or map catalogue and holdings metadata",
      "Configure licensed-resource and open-access routes",
      "Process circulation, search and document requests",
      "Record service use and resource availability indicators"
    ]
  },
  {
    "n": "13",
    "cluster": "IV",
    "title": "Scholarly Output Management",
    "lead": "Researcher / Library / Research Office",
    "summary": "Registers and verifies publications, theses, reports and other scholarly outputs.",
    "functions": [
      "Publication, thesis, dissertation, report and conference output records",
      "DOI, PMID, ORCID, Crossref and other identifier links where available",
      "Author, affiliation, funder and project relationship metadata",
      "Output validation, correction, version and open-access status"
    ],
    "workflow": [
      "Capture output metadata from an authorised source",
      "Match authors, affiliations and persistent identifiers",
      "Check duplicate records and metadata quality",
      "Validate output with the responsible institution or author",
      "Link the output to projects and repositories"
    ]
  },
  {
    "n": "14",
    "cluster": "IV",
    "title": "Research Collaboration Management",
    "lead": "Research Office / Collaboration and Partnership Unit",
    "summary": "Supports discovery and coordination of institutional, national and international research collaborations.",
    "functions": [
      "Researcher expertise and institutional capability matching",
      "Collaboration requests, partner directories and contact routing",
      "MoU, agreement and partnership metadata where authorised",
      "Joint proposal, project, output and collaboration activity links"
    ],
    "workflow": [
      "Identify expertise or collaboration need",
      "Discover potential partners through approved metadata",
      "Submit and route collaboration request",
      "Record agreement and permission references",
      "Link joint proposals, projects and outputs",
      "Review collaboration outcomes"
    ]
  },
  {
    "n": "15",
    "cluster": "IV",
    "title": "Knowledge Repository Management",
    "lead": "Institutional Repository Manager / Library",
    "summary": "Manages discovery and preservation metadata for authorised institutional research outputs.",
    "functions": [
      "Repository collections, item metadata and deposit workflows",
      "Persistent identifiers, versioning, embargo and access conditions",
      "FAIR-aligned metadata, provenance and preservation information",
      "Repository harvesting, export, backup and discovery interfaces"
    ],
    "workflow": [
      "Select approved output for deposit",
      "Check copyright, licence and deposit permission",
      "Create metadata and assign or link identifiers",
      "Set access, embargo and preservation conditions",
      "Publish or restrict record according to approval",
      "Review metadata and preservation status"
    ]
  },
  {
    "n": "16",
    "cluster": "V",
    "title": "Research Analytics and Intelligence",
    "lead": "Research Intelligence / Analytics Unit",
    "summary": "Produces validated research trends, expertise maps and intelligence briefs from authorised metadata.",
    "functions": [
      "Research topic, publication and funding trend analysis",
      "Researcher expertise and institutional capability mapping",
      "Citation, collaboration and research network analysis",
      "AI-assisted discovery and evidence summaries with source traceability"
    ],
    "workflow": [
      "Define an approved analytical question and purpose",
      "Select authorised, quality-checked metadata sources",
      "Run analysis and document methods and limitations",
      "Validate outputs with domain experts",
      "Publish access-controlled dashboard or intelligence brief"
    ]
  },
  {
    "n": "17",
    "cluster": "V",
    "title": "Institutional Interoperability Management",
    "lead": "IT / Integration Team and Institutional Data Stewards",
    "summary": "Connects approved institutional and external systems using documented interfaces and metadata standards.",
    "functions": [
      "API gateway, institution-specific adapters and connector registry",
      "Metadata crosswalks, validation rules and exchange profiles",
      "Persistent identifier matching and entity-linking services",
      "Exchange monitoring, provenance, error handling and conformance tests"
    ],
    "workflow": [
      "Define use case, data owner and lawful purpose",
      "Agree interface, metadata profile and access scope",
      "Map and validate source metadata",
      "Complete security and conformance testing",
      "Enable approved exchange and log provenance",
      "Monitor quality, errors and permissions"
    ]
  },
  {
    "n": "18",
    "cluster": "V",
    "title": "Governance and Information Security",
    "lead": "Institutional Governance / Cybersecurity / Data Protection Leads",
    "summary": "Applies governance, privacy, security and accountability controls across all platform functions.",
    "functions": [
      "Role-based and purpose-based access control and institution scopes",
      "Data classification, sharing agreements and retention rules",
      "Authentication, MFA, encryption, audit and access reviews",
      "Incident response, risk registers, security testing and compliance evidence"
    ],
    "workflow": [
      "Approve governance policy, roles and data-sharing purposes",
      "Classify records and define access conditions",
      "Configure and review security controls",
      "Monitor audit events and security alerts",
      "Respond to incidents and track remediation",
      "Review access, retention and compliance periodically"
    ]
  },
  {
    "n": "19",
    "cluster": "V",
    "title": "Institutional Reporting and Decision Support",
    "lead": "Institutional Management / Research Office / Reporting Unit",
    "summary": "Provides validated dashboards and reports for authorised institutional planning and oversight.",
    "functions": [
      "Institutional research activity and capacity dashboards",
      "Project, funding, publication and library service reports",
      "Data quality, onboarding, service and system performance indicators",
      "Scheduled reports, evidence notes and decision-support summaries"
    ],
    "workflow": [
      "Define reporting purpose and authorised audience",
      "Select approved and validated data sources",
      "Generate aggregate indicators and quality checks",
      "Review context, limitations and confidentiality",
      "Publish report to authorised decision-makers",
      "Record decisions and follow-up actions"
    ]
  },
  {
    "n": "20",
    "cluster": "V",
    "title": "Research Performance and Impact Assessment",
    "lead": "Institutional Research Leadership / Evaluation Team",
    "summary": "Assesses research outputs, outcomes and impact using transparent and context-sensitive evidence.",
    "functions": [
      "Research output and outcome monitoring across the research lifecycle",
      "Responsible bibliometric and collaboration indicators",
      "Evidence translation into policy, practice, education and public health",
      "Impact narratives, case studies, sustainability and follow-up measures"
    ],
    "workflow": [
      "Agree evaluation questions and baseline",
      "Select suitable indicators and evidence sources",
      "Collect validated output and outcome information",
      "Assess impact with qualitative and quantitative evidence",
      "Document limitations and stakeholder validation",
      "Prepare impact report and improvement actions"
    ]
  }
];

const moduleClusters = [
 {id:"I",title:"Institutional Research Administration and Human Resources",subtitle:"Institution profiles, researcher identity, capacity building and authorised workforce information."},
 {id:"II",title:"Research Project and Financial Management",subtitle:"Proposal development, funding and grant information, project monitoring and evaluation."},
 {id:"III",title:"Research Ethics, Infrastructure and Data Management",subtitle:"Independent ethics workflow metadata, clinical trial records, facilities and responsible data stewardship."},
 {id:"IV",title:"Library, Knowledge and Research Collaboration",subtitle:"Medical library services, scholarly outputs, partnerships and institutional knowledge repositories."},
 {id:"V",title:"Research Intelligence, Interoperability and Governance",subtitle:"Analytics, system connections, security, institutional reporting and research impact."}
];

const cycleStages = [
 ["01","Research idea & question","Researcher / Faculty","Define the problem, research question, objectives, population and feasibility.","Research topic consultation; preliminary literature search; research training."],
 ["02","Literature discovery & evidence","Medical Library + Researcher","Search biomedical databases, identify evidence, manage references and record search strategy.","Search strategy design; MeSH terms; Boolean searching; reference manager support."],
 ["03","Concept note & proposal","Researcher + Research Office","Prepare rationale, objectives, methods, work plan, budget and expected outputs.","Proposal template guidance; funding call information; writing and citation support."],
 ["04","Institutional scrutiny","Institution / Research Management","Verify affiliation, completeness, feasibility, resources and institutional authorisation.","Document checklist; submission tracking; clarification and resubmission support."],
 ["05","Ethics / regulatory review","Competent Ethics / Regulatory Body","Submit required materials and follow the independent committee or authority process.","Process information; document organisation; status reference and amendment tracking."],
 ["06","Funding assessment & award","Funding Agency","Complete eligibility checks, scientific assessment, decision and award conditions.","Funding intelligence; call alerts; eligibility information; application tracking."],
 ["07","Project initiation & planning","PI + Institution","Activate approved project, assign roles, define milestones, data plan and responsibilities.","Project workspace; task calendar; data management plan support."],
 ["08","Research implementation","PI + Research Team","Conduct work under approved protocol, document progress and manage changes appropriately.","Literature updates; document support; training; research data stewardship."],
 ["09","Monitoring & evaluation","M&E Unit + Institution","Submit progress, milestones, deliverables, risks and evidence against approved indicators.","Progress reporting templates; reminder and escalation workflow."],
 ["10","Data analysis & interpretation","Research Team + Specialists","Manage, analyse and interpret data with qualified methodological and statistical support.","Data management guidance; referral to biostatistics / methods experts; reproducibility resources."],
 ["11","Writing, publication & dissemination","Researcher + Library","Prepare manuscript, select suitable journal, manage citations and disseminate outputs.","Reference checking; journal information; open access and copyright guidance."],
 ["12","Impact, preservation & closure","Institution + Library + Governance","Record outputs, datasets, impact, final reports and preservation information.","Repository deposit; persistent identifiers; bibliometrics; impact and reporting support."]
];

const libraryServices = [
 {n:"01",title:"Biomedical literature search & discovery",group:"Discover evidence",desc:"Help researchers locate relevant biomedical evidence across authorised databases and information resources.",items:["Develop search questions using PICO / PECO or other suitable frameworks","Build Boolean search strategies, keywords, synonyms and subject headings such as MeSH","Search PubMed / MEDLINE, PubMed Central, Europe PMC, WHO resources, Cochrane and other subscribed databases as available","Identify grey literature, guidelines, theses, dissertations and institutional research","Document databases, dates, search strings and limits for reproducibility","Set up search alerts and current-awareness services"],out:"Search strategy, database list, search log and selected references."},
 {n:"02",title:"Systematic, scoping & evidence review support",group:"Synthesis support",desc:"Provide information-specialist support to help review teams plan and document comprehensive searches.",items:["Advise on review question frameworks and search concepts","Develop and peer-review database search strategies where trained staff are available","Support deduplication workflows and citation export","Help organise title / abstract and full-text screening tools","Provide access to PRISMA and review reporting guidance","Maintain search updates and reproducible search documentation"],out:"Search methods, export files, search documentation and review workflow guidance. Review decisions and evidence conclusions remain with the research team."},
 {n:"03",title:"Reference & citation management",group:"Research organisation",desc:"Help researchers organise sources and produce accurate, consistent citations.",items:["Set up Zotero, EndNote, Mendeley or other supported reference tools","Import, deduplicate, tag and organise references","Create citation libraries and shared group libraries","Support citation styles and bibliography generation","Help link references with manuscript writing workflows","Provide citation accuracy and source-verification guidance"],out:"Organised reference library, shared collections and citation workflow."},
 {n:"04",title:"Research proposal & funding information",group:"Planning & funding",desc:"Connect researchers with research information and support resources during proposal development.",items:["Identify funding calls and grant information sources","Help locate eligibility rules, deadlines and funder guidance","Provide literature and background evidence for proposal rationale","Guide researchers to institutional proposal templates and checklists","Support reference lists and evidence documentation","Track proposal information links and submission references where authorised"],out:"Funding information digest, proposal literature pack and submission checklist. The funder makes all award decisions."},
 {n:"05",title:"Research data management & repositories",group:"Data stewardship",desc:"Support responsible description, organisation, discovery and preservation of research outputs and datasets.",items:["Provide guidance on data management plan structure","Explain FAIR metadata principles and dataset description","Help identify suitable institutional or subject repositories","Support metadata, keywords, licences and persistent identifier information","Guide deposit of approved theses, articles, reports and datasets","Explain preservation, versioning and access conditions"],out:"Data management guidance, repository deposit support and metadata records. Sensitive data access requires separate authorisation."},
 {n:"06",title:"Publication, open access & scholarly communication",group:"Publish & disseminate",desc:"Help authors navigate scholarly publishing options and lawful dissemination.",items:["Locate journal aims, scope, author instructions and indexing information","Explain open access models, institutional agreements and article processing charge information","Provide guidance on copyright, licences and self-archiving policies","Help identify warning signs of questionable publishing practices","Support manuscript reference checking and repository deposit","Promote responsible sharing of accepted manuscripts and research outputs"],out:"Journal information, author checklist, open access options and repository guidance. The library does not guarantee acceptance or journal quality."},
 {n:"07",title:"Bibliometrics & research impact support",group:"Research intelligence",desc:"Help institutions and researchers understand scholarly output and indicators in context.",items:["Compile publication and citation metadata from available sources","Support author / institution profile disambiguation","Explain citation counts, h-index and field-normalised indicators","Map collaboration patterns and co-authorship","Prepare institutional publication trend reports","Discuss responsible use and limitations of metrics"],out:"Bibliometric summaries, publication lists and contextual indicator reports. Metrics should not be used as the sole measure of research quality."},
 {n:"08",title:"Researcher profiles & scholarly identity",group:"Visibility & collaboration",desc:"Improve the discoverability and accuracy of researcher and institutional research information.",items:["Support ORCID profile creation and record linking","Help identify DOI, Crossref, DataCite and organisation identifier metadata","Check author name variants and affiliation metadata","Support institutional repository profiles and publication lists","Help discover collaborators and institutional expertise","Guide researchers on profile maintenance and public visibility"],out:"Verified profile metadata, linked outputs and improved research discoverability."},
 {n:"09",title:"Research training & information literacy",group:"Capacity building",desc:"Build researcher and student skills in finding, evaluating, managing and communicating evidence.",items:["Conduct PubMed / MEDLINE and advanced database search training","Teach MeSH, Boolean logic and search documentation","Provide reference manager workshops","Train on plagiarism awareness, citation practice and copyright","Offer systematic review search and evidence literacy workshops","Provide responsible AI use and source verification awareness"],out:"Workshops, guides, tutorials, training records and researcher learning resources."},
 {n:"10",title:"Document delivery & licensed resource access",group:"Access to knowledge",desc:"Facilitate lawful access to books, journals and other scholarly resources.",items:["Manage library catalogue and electronic resource discovery","Explain remote access and institutional authentication procedures","Provide interlibrary loan or document delivery where agreements allow","Guide users to open access versions and repositories","Manage circulation, renewals and library enquiries","Monitor resource usage and identify collection gaps"],out:"Resource access guidance, lawful document delivery and collection-use reports."},
 {n:"11",title:"Research integrity, copyright & responsible AI",group:"Integrity & compliance information",desc:"Provide information services that help researchers understand responsible scholarly communication.",items:["Explain citation, attribution and plagiarism prevention practices","Provide copyright, licence and permitted-use information","Guide data citation and source provenance practices","Provide information about publication corrections and retractions","Explain transparent reporting of AI-assisted research tools","Direct users to institutional research integrity and ethics policies"],out:"Research integrity information, training and referral to competent institutional offices. Formal investigations and ethics decisions are outside library authority."},
 {n:"12",title:"Clinical, health policy & guideline information",group:"Specialist information",desc:"Help users discover reliable clinical, public health and health policy information resources.",items:["Locate clinical practice guidelines and evidence summaries","Search WHO and other recognised public health resources","Identify clinical trial registry records and published trial results","Find health technology assessment and policy documents","Support evidence searches for teaching and research questions","Provide source links and date / version information"],out:"Documented information search and source links. Library services do not provide patient-specific medical advice or replace clinical judgement."}
];

const phases = [
 {id:"I",title:"Phase I – Core platform",priority:"PRIORITY 1",subtitle:"Foundation and initial implementation",color:"teal",features:["Digital library and discovery","Institutional repository","Researcher profiles","Literature search","Reference management","Research output tracking","User and access management"],deliver:"A stable, governed platform with core discovery, profiles, repository and user services."},
 {id:"II",title:"Phase II – Research intelligence",priority:"PRIORITY 2",subtitle:"Advanced institutional research support",color:"blue",features:["Bibliometric analysis","Systematic review management","Research funding intelligence","Research collaboration","Research data management","Publication intelligence","Research performance dashboard"],deliver:"Connected research metadata, institutional analytics, collaboration and structured research support."},
 {id:"III",title:"Phase III – AI-enabled research ecosystem",priority:"PRIORITY 3",subtitle:"Intelligent and predictive research support",color:"violet",features:["AI research assistant","Research gap identification","AI literature analysis","Knowledge graph","Research recommendation engine","Predictive research analytics","Institutional research intelligence"],deliver:"Source-traceable AI-assisted discovery and decision support with human review and governance."}
];

const overallSteps = [
 ["01","Research idea & profile","Researcher / Faculty","Create or update researcher profile, research idea and identifier references."],
 ["02","Institutional verification","Institution / Research Office","Verify affiliation, proposal completeness, local approvals and institutional authority."],
 ["03","Ethics & regulatory review","Ethics Committee / Competent Body","Conduct independent review and record authorised references and decisions."],
 ["04","Funding & award decision","Funding Agency","Screen, assess and record funding decisions through the funder's own procedures."],
 ["05","Project implementation","Principal Investigator / Institution","Start only after required approvals; record milestones, resources and project updates."],
 ["06","Monitoring & evaluation","Monitoring & Evaluation","Review progress evidence, deliverables, risks and authorised outcome indicators."],
 ["07","Library, data & publication","Library / Data Steward / Researcher","Support evidence discovery, data stewardship, repository deposit and publication metadata."],
 ["08","Impact & preservation","Institution / Governance","Assess outputs and impact, preserve authorised records and report aggregate indicators."]
];

const seedProposals = [
 {id:"HRIS-PR-1001",title:"Biomedical literature access and research capacity mapping",type:"Institutional research project",pi:"Demo Researcher",institution:"Demonstration Medical College",status:"Institutional review",date:"2026-11-12",next:"Institutional research office to complete administrative verification",events:[["2026-11-12","Draft proposal record created","Researcher"],["2026-11-13","Submitted for institutional review","Researcher"],["2026-11-14","Administrative review in progress","Institutional Research Office"]]},
 {id:"HRIS-PR-1002",title:"Evidence synthesis support for public health research",type:"Evidence synthesis",pi:"Demo Faculty Member",institution:"Demonstration Health Sciences University",status:"Revision requested",date:"2026-11-18",next:"Researcher to respond to institutional clarification comments",events:[["2026-11-15","Draft proposal record created","Researcher"],["2026-11-17","Submitted to institutional office","Researcher"],["2026-11-18","Clarification requested","Institutional Research Office"]]},
 {id:"HRIS-PR-1003",title:"Institutional repository and research output discovery pilot",type:"Digital library project",pi:"Demo Principal Investigator",institution:"Demonstration Research Institute",status:"Funding review",date:"2026-11-20",next:"Funding body review status to be updated by authorised officer",events:[["2026-11-10","Proposal created","Researcher"],["2026-11-12","Institutional verification completed","Institution"],["2026-11-14","Ethics / applicability check recorded","Institution"],["2026-11-20","Funding review reference recorded","Funding Agency"]]}
];

