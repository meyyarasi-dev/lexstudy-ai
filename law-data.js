'use strict';
// Original study outlines: these are not the complete statutes or legal advice.
// Official source links are supplied separately; imported full documents are indexed by the user device.
const INDIA_CODE='https://indiacode.gov.in/home';
const ESCR='https://scr.sci.gov.in/scrsearch/?escr_flag=&p=pdf_search%2Ffooterlinks%2Fab';
const LAW_ACTS=[
 ['Constitution of India','Constitutional Law','https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf','https://www.legislative.gov.in/'],
 ['Indian Contract Act, 1872','Contract Law','https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf','https://www.indiacode.nic.in/handle/123456789/12845'],
 ['Bharatiya Nyaya Sanhita, 2023 (BNS)','Criminal Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/20062?col=123456789%2F1362&view_type=search'],
 ['Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)','Criminal Procedure','https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf','https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf'],
 ['Bharatiya Sakshya Adhiniyam, 2023 (BSA)','Law of Evidence','','https://www.indiacode.nic.in/indiacode/handle/123456789/20063?col=123456789%2F1362&view_type=search'],
 ['Transfer of Property Act, 1882','Property Law','https://www.indiacode.nic.in/bitstream/123456789/2338/1/A1882-04.pdf','https://www.indiacode.nic.in/bitstream/123456789/2338/1/A1882-04.pdf'],
 ['Code of Civil Procedure, 1908','Civil Procedure','','https://www.indiacode.nic.in/indiacode/handle/123456789/2191?view_type=browse'],
 ['Specific Relief Act, 1963','Contract Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/1583?view_type=browse'],
 ['Limitation Act, 1963','Civil Procedure','https://www.indiacode.nic.in/bitstream/123456789/1565/5/A1963-36.pdf','https://www.indiacode.nic.in/indiacode/handle/123456789/1565?col=123456789%2F1362&view_type=search'],
 ['Hindu Marriage Act, 1955','Family Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/1560?sam_handle=123456789%2F1362&view_type=search'],
 ['Hindu Succession Act, 1956','Family Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/1713?view_type=browse'],
 ['Arbitration and Conciliation Act, 1996','ADR','','https://www.indiacode.nic.in/indiacode/handle/123456789/1978?view_type=browse'],
 ['Consumer Protection Act, 2019','Tort & Consumer Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/15256?sam_handle=123456789%2F1362&view_type=browse'],
 ['Companies Act, 2013','Company Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/2114?view_type=browse'],
 ['Environment (Protection) Act, 1986','Environmental Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/1876?view_type=browse'],
 ['Information Technology Act, 2000','Cyber Law','https://www.indiacode.nic.in/bitstream/123456789/13116/1/it_act_2000_updated.pdf','https://www.indiacode.nic.in/indiacode/handle/123456789/1999?locale=en'],
 ['Legal Services Authorities Act, 1987','Clinical Legal Education','','https://www.indiacode.nic.in/indiacode/handle/123456789/1925?view_type=browse'],
 ['Advocates Act, 1961','Professional Ethics','','https://www.indiacode.nic.in/indiacode/handle/123456789/1631?view_type=browse'],
 ['Right to Information Act, 2005','Administrative Law','','https://www.indiacode.nic.in/indiacode/handle/123456789/17520?col=123456789%2F2510&view_type=search'],
 ...[
 ['Sale of Goods Act, 1930','Contract Law'],['Indian Partnership Act, 1932','Commercial Law'],['Limited Liability Partnership Act, 2008','Commercial Law'],['Negotiable Instruments Act, 1881','Commercial Law'],['Special Marriage Act, 1954','Family Law'],['Indian Succession Act, 1925','Family Law'],['Guardians and Wards Act, 1890','Family Law'],['Protection of Women from Domestic Violence Act, 2005','Family Law'],['Indian Easements Act, 1882','Property Law'],['Registration Act, 1908','Property Law'],['Indian Stamp Act, 1899','Property Law'],['Copyright Act, 1957','Intellectual Property'],['Patents Act, 1970','Intellectual Property'],['Trade Marks Act, 1999','Intellectual Property'],['Designs Act, 2000','Intellectual Property'],['Competition Act, 2002','Commercial Law'],['Insolvency and Bankruptcy Code, 2016','Commercial Law'],['Water (Prevention and Control of Pollution) Act, 1974','Environmental Law'],['Air (Prevention and Control of Pollution) Act, 1981','Environmental Law'],['National Green Tribunal Act, 2010','Environmental Law'],['Industrial Relations Code, 2020','Labour Law'],['Code on Wages, 2019','Labour Law'],['Code on Social Security, 2020','Labour Law'],['Occupational Safety, Health and Working Conditions Code, 2020','Labour Law'],['Digital Personal Data Protection Act, 2023','Cyber Law'],['Protection of Human Rights Act, 1993','Human Rights'],['Juvenile Justice (Care and Protection of Children) Act, 2015','Criminal Law'],['Protection of Children from Sexual Offences Act, 2012','Criminal Law'],['Indian Penal Code, 1860 (historical / transition)','Criminal Law'],['Code of Criminal Procedure, 1973 (historical / transition)','Criminal Procedure'],['Indian Evidence Act, 1872 (historical / transition)','Law of Evidence']
 ].map(([name,subject])=>[name,subject,'',INDIA_CODE])
].map(([name,subject,pdf,url],i)=>({id:'act-'+(i+1),name,subject,pdf:['https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf','https://indiacode.gov.in/server/api/core/bitstreams/e7571d39-11a7-4a2c-86e3-c515ae43e617/content','https://www.mha.gov.in/files/documents/250883_english_01042024.pdf','https://mha.gov.in/files/documents/250884_2english_01042024.pdf','https://mha.gov.in/files/documents/250882_english_01042024_0.pdf'][i]||'',url:['https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf','https://indiacode.gov.in/items/0e782442-f035-4d53-aace-81b1552a8cf2','https://www.mha.gov.in/files/documents/250883_english_01042024.pdf','https://mha.gov.in/files/documents/250884_2english_01042024.pdf','https://mha.gov.in/files/documents/250882_english_01042024_0.pdf','https://indiacode.gov.in/home','https://indiacode.gov.in/handle/123456789/496430'][i]||INDIA_CODE}));
const LAW_SUBJECTS=[
 ['Constitutional Law',1,'constitution constitutional law fundamental rights dpsp polity',[
 ['Preamble and Constitution','Study the constitutional purpose and the values of justice, liberty, equality and fraternity.','Connect the Preamble with the structure of government and rights.','Explain how constitutional supremacy differs from parliamentary sovereignty.'],
 ['Fundamental Rights','Distinguish the protected right, the person entitled to invoke it and the permissible restrictions.','Study equality, freedoms, life and personal liberty, religious freedom, cultural rights and constitutional remedies.','Use the relevant article and its conditions rather than relying on a broad slogan.'],
 ['Directive Principles and Fundamental Duties','Compare enforceable rights with principles that guide governance.','Read Part IV and Part IVA alongside the rights provisions.','Discuss how courts and legislatures reconcile constitutional objectives.'],
 ['Union and State powers','Distinguish the Union, State and Concurrent Lists in the Seventh Schedule.','Study legislative competence, repugnancy, residuary powers and constitutional limits.','Identify which provision controls before reaching a conclusion.'],
 ['Judicial review and writs','Study the purpose of reviewing legislative and administrative action.','Compare habeas corpus, mandamus, prohibition, certiorari and quo warranto.','Explain jurisdiction, grounds and limits with verified case authority.'],
 ['Amendments, emergencies and federalism','Study amendment procedures and the basic structure doctrine.','Distinguish national, state and financial emergency provisions.','Read the original constitutional text and later amendments together.']
 ]],
 ['Jurisprudence',1,'jurisprudence legal theory legal rights legal method',[
 ['Nature and sources of law','Study law as a system of norms and institutions.','Distinguish legislation, precedent and custom as sources.','Compare legal validity with moral justification.'],
 ['Schools of jurisprudence','Compare natural law, positivism, historical, sociological and realist approaches.','Identify each theory’s account of what makes a rule legal.','Explain the strength and limitation of each school.'],
 ['Legal rights and duties','A legal right is a claim, liberty, power or immunity recognised within a legal system.','Study the relationship between claim-rights and corresponding duties.','Compare interest and will theories; use examples to illustrate rather than replace definitions.'],
 ['Possession and ownership','Distinguish factual control from legally recognised title.','Study possession, intention and legal protection separately.','Compare ownership, limited interests and remedies.'],
 ['Legal personality and liability','Study who may hold rights and duties, including natural and juristic persons.','Distinguish legal personality from capacity.','Analyse responsibility, fault, causation and legal consequences.']
 ]],
 ['Contract Law',1,'contract agreement specific relief sale goods contract i contract ii',[
 ['Formation of contract','Study proposal, acceptance, consideration and intention to create legal obligations.','Read the Indian Contract Act provisions on communication, revocation and enforceability.','Compare an agreement with a legally enforceable contract.'],
 ['Capacity and free consent','Identify the parties’ capacity and whether consent is genuine.','Distinguish coercion, undue influence, fraud, misrepresentation and mistake.','Explain the consequences under the applicable provision, not all defects have the same effect.'],
 ['Void, voidable and contingent contracts','A void agreement lacks enforceability; a voidable contract may be avoided by an entitled party under the applicable rules.','Study contingent agreements and conditions affecting performance.','Compare the facts and legal effects in a problem question.'],
 ['Performance, discharge and remedies','Study performance, breach, termination and discharge.','Identify the relevant rule for damages and specific relief.','Keep contractual obligations and remedies distinct.'],
 ['Indemnity, guarantee, bailment and agency','Compare the rights and duties of indemnifier and indemnified, surety and creditor, bailor and bailee, principal and agent.','Identify the legal relationship before applying the statutory rule.','Study formation, termination and available remedies.'],
 ['Sale of goods and partnership','Study sale versus agreement to sell, conditions, warranties and transfer of risk.','Distinguish partnership from other business arrangements.','Use the Sale of Goods Act and Partnership Act for precise provisions.']
 ]],
 ['Law of Torts & Consumer Protection',1,'tort torts consumer protection negligence',[
 ['Nature and elements of tort','A tort concerns a civil wrong recognised by law; it is not identical to breach of contract.','Study duty, breach, causation, injury and available defences where relevant.','Distinguish the nature of liability and relief in each claim.'],
 ['Negligence and defences','Analyse the standard of care, breach, causal connection and legally recognised damage.','Study contributory negligence and voluntary assumption of risk where applicable.','Apply facts to the elements in a structured problem answer.'],
 ['Strict, absolute and vicarious liability','Compare different bases for imposing responsibility.','Identify whether fault is required and whether a defence may apply.','Read the judgments and the statutory context before stating a rule.'],
 ['Defamation, nuisance and trespass','Compare interference with reputation, enjoyment of property and protected interests.','Study the elements and legal defences of each wrong.','Avoid assuming criminal and civil liability are identical.'],
 ['Consumer protection','Study consumer, defect, deficiency and unfair trade practice in the Consumer Protection Act, 2019.','Read forum jurisdiction and procedure from the current statute and rules.','Compare available consumer remedies with ordinary civil claims.']
 ]],
 ['Criminal Law — BNS',1,'criminal law penal code ipc bharatiya nyaya sanhita bns offences',[
 ['General principles of criminal liability','Read the definition of the offence and its required conduct and mental element.','Study causation, attempt, abetment and common participation where relevant.','Check the applicable law and commencement or transitional provisions.'],
 ['General exceptions','Study circumstances where the law recognises exceptions or defences.','Distinguish factual mistake, legal capacity and private defence under the applicable text.','Apply the conditions and limits of an exception, not just its label.'],
 ['Offences against persons','Identify the statutory elements, mental state and distinctions between categories.','Compare offences by their legal requirements, not emotional descriptions.','Use the BNS text for current numbering; older IPC decisions may require transition analysis.'],
 ['Property offences','Distinguish unlawful taking, dishonest dealing, deception and breach of trust by their legal elements.','Study the applicable offence definitions and exceptions.','Avoid importing old IPC section numbers into BNS answers without checking.'],
 ['Sentencing and criminal law reform','Study punishment categories, proportionality and the statutory framework.','Compare retributive, deterrent, preventive and rehabilitative theories.','Verify commencement, savings and subsequent amendments using official texts.']
 ]],
 ['Family Law',1,'family law hindu muslim marriage succession inheritance personal law',[
 ['Marriage and matrimonial relief','Study applicable personal or civil marriage law and the conditions of a valid marriage.','Compare matrimonial remedies, separation and dissolution under the relevant statutes.','Identify which legal regime applies before stating an answer.'],
 ['Maintenance and protection','Study the legal basis of maintenance and protective relief under relevant laws.','Separate eligibility, procedure and the factors affecting relief.','Verify current statutory text and any relevant judgment.'],
 ['Hindu succession','Study intestate succession and the definitions of heirs under the Hindu Succession Act.','Distinguish succession, coparcenary interests and testamentary dispositions.','Check applicable amendments and facts before stating a share.'],
 ['Muslim personal law','Study the sources, marriage, dissolution, maintenance and inheritance concepts relevant to the syllabus.','Distinguish personal-law principles from legislation and court interpretations.','Do not assume the same rule applies to every family-law situation.'],
 ['Adoption, guardianship and custody','Compare adoption, guardianship and custody as distinct legal relationships.','Study the applicable statutes and the welfare of the child.','Use statutory conditions and verified authority in an exam answer.']
 ]],
 ['Administrative Law',2,'administrative law administrative action rti natural justice',[
 ['Rule of law and separation of powers','Study how legal limits constrain administrative power.','Distinguish legislative, executive and judicial functions.','Connect accountability with constitutional remedies.'],
 ['Delegated legislation','Study the relationship between enabling statutes and subordinate rules.','Distinguish delegation from independent legislative authority.','Analyse procedural and substantive limits.'],
 ['Natural justice','Study fair hearing and impartial decision-making.','Identify whether a duty of fairness arises and what procedure is appropriate.','Consider lawful exceptions and the consequence of a breach.'],
 ['Judicial review','Study legality, procedural fairness and rational exercise of administrative power.','Distinguish review of legality from ordinary merits review.','Identify appropriate remedies and jurisdiction.'],
 ['Right to information','Study access to information held by public authorities, subject to the statutory framework.','Read obligations, exemptions, appeals and information commissions in the RTI Act.','Check the current Act and rules rather than relying on old summaries.']
 ]],
 ['Property Law',2,'property law transfer of property easement registration',[
 ['Transfer of property','Study what constitutes a transfer under the Transfer of Property Act.','Distinguish transferability, competence and conditions on transfers.','Identify the legal nature of the property and interest.'],
 ['Sale and mortgage','Compare an outright sale with a security interest created by mortgage.','Study rights and obligations of transferor and transferee or mortgagor and mortgagee.','Read applicable requirements for form and registration.'],
 ['Lease, licence and gift','Distinguish transfer of a right to enjoy property from permission to use it.','Study essential conditions of a gift and relevant formalities.','Analyse duration, consideration, rights and termination.'],
 ['Easements and actionable claims','Study rights attached to the enjoyment of property and the legal nature of claims.','Compare easement, ownership and licence.','Use the relevant statutes for creation, transfer and extinction.'],
 ['Registration and stamp duties','Distinguish registration requirements from stamp duty obligations.','Study the purpose of recording instruments and consequences of non-compliance.','Rates and local rules vary; verify the relevant state legislation.']
 ]],
 ['Company Law',2,'company law companies corporate law corporate governance',[
 ['Incorporation and legal personality','Study the legal effect of incorporation and separate legal personality.','Compare company, members and directors as distinct actors.','Read statutory exceptions and judicial treatment where relevant.'],
 ['Constitutional documents and capital','Study memorandum, articles, share capital and membership.','Distinguish internal governance rules from statutory obligations.','Compare issue, transfer and alteration of capital as separate topics.'],
 ['Directors and corporate governance','Study appointment, powers, duties, conflicts and accountability.','Distinguish directors’ responsibilities from members’ voting rights.','Check the Companies Act and current rules.'],
 ['Meetings, resolutions and accounts','Study notice, voting, meeting procedure and record-keeping.','Distinguish types of resolutions and the decisions requiring them.','Read relevant statutory sections and rules before giving procedural specifics.'],
 ['Oppression, mismanagement and winding up','Study remedies concerning company governance and disputes.','Compare corporate restructuring, insolvency and dissolution.','Identify the applicable Companies Act or insolvency framework.']
 ]],
 ['Labour and Industrial Law',2,'labour labor industrial employment wages social security',[
 ['Employment relationship','Study the distinction between employment and independent contracting.','Identify applicable definitions and worker categories under the relevant law.','Verify current central and state rules.'],
 ['Wages and working conditions','Study wage protections, working time and occupational safety.','Distinguish minimum standards from contractual benefits.','Check commencement notifications and applicable state rules.'],
 ['Industrial disputes and collective bargaining','Study dispute resolution, collective representation and industrial relations.','Compare negotiation, conciliation, adjudication and settlement.','Use the relevant statutory framework for procedural rules.'],
 ['Social security and welfare','Study the purpose of social insurance, compensation and welfare schemes.','Identify eligibility conditions and the responsible institution.','Do not assume one scheme covers all workers.'],
 ['Labour codes and transition','Study the four labour codes and the earlier laws relevant to your syllabus.','Check which provisions and rules apply to the period in question.','Use official commencement notifications rather than assuming every code provision operates identically.']
 ]],
 ['Environmental Law',2,'environment environmental law pollution wildlife green tribunal',[
 ['Environmental principles','Study sustainable development, precaution and polluter-pays concepts.','Connect prevention of harm with regulatory and judicial mechanisms.','Read authoritative judgments for the scope of each principle.'],
 ['Constitutional environmental protection','Study environmental duties and governance within the constitutional framework.','Compare legislative regulation and constitutional remedies.','Use the relevant article and verified case law.'],
 ['Pollution regulation','Read the Water, Air and Environment (Protection) Acts.','Study how standards, authorities, approvals and enforcement interact.','Check current rules and relevant notifications.'],
 ['Environmental impact and conservation','Study assessment, consultation, conservation and regulatory decision-making.','Distinguish project approval from ongoing compliance obligations.','Verify the current regulatory instruments for the activity.'],
 ['Environmental remedies and NGT','Study the statutory role and jurisdiction of the National Green Tribunal.','Compare regulatory enforcement with judicial remedies.','Check the applicable limitation and jurisdiction provisions in the official text.']
 ]],
 ['Civil Procedure & Limitation',3,'civil procedure cpc limitation civil suits decree execution',[
 ['Jurisdiction and institution of suits','Study territorial, pecuniary and subject-matter jurisdiction.','Identify parties, cause of action and the appropriate court.','Read the Code of Civil Procedure and relevant local rules.'],
 ['Pleadings and issues','Distinguish plaint, written statement, pleadings and evidence.','Study amendment, admissions and framing of issues.','Organise a problem by procedural stage.'],
 ['Interim orders and trial','Study temporary relief, discovery, evidence and hearing stages.','Compare interim and final orders.','Use the relevant rules and conditions instead of blanket procedural claims.'],
 ['Judgment, decree, appeal and execution','Distinguish judgment, decree and order.','Study appeals, review, revision and execution as separate processes.','Verify the applicable forum and statutory limitations.'],
 ['Limitation','Study the effect of limitation periods and computation rules.','Distinguish accrual, exclusion of time and extension where permitted.','Read the applicable article of the Limitation Act schedule.']
 ]],
 ['Criminal Procedure — BNSS',3,'criminal procedure bnss crpc investigation bail trial',[
 ['Criminal courts and jurisdiction','Study the classes of criminal courts and the allocation of jurisdiction.','Identify which court or authority is empowered under the applicable law.','Check commencement and savings for historical CrPC material.'],
 ['Investigation and procedural safeguards','Distinguish investigation, inquiry and trial.','Study reporting, investigation powers and safeguards from the BNSS text.','Read the applicable provision and judicial interpretation.'],
 ['Arrest, bail and remand','Study the statutory framework governing liberty and procedural safeguards.','Compare different bail concepts and conditions.','Do not extrapolate a procedure from an outdated section number.'],
 ['Charge and trial','Compare the stages from initiation through charge, evidence and decision.','Distinguish different trial categories under the applicable statute.','Keep investigation and trial functions separate.'],
 ['Appeals, revision and execution','Study review mechanisms and execution of criminal judgments.','Identify the statutory remedy, forum and applicable limitations.','Use the officially published BNSS and applicable historical law.']
 ]],
 ['Law of Evidence — BSA',3,'evidence bharatiya sakshya adhiniyam bsa indian evidence act',[
 ['Facts, relevancy and admissibility','Distinguish facts in issue, relevant facts and admissibility.','Study the statutory rules for connecting evidence to the issue.','Explain why relevance alone may not settle admissibility.'],
 ['Admissions and confessions','Compare the concepts and the conditions governing their use.','Study statutory exclusions and safeguards.','Refer to the applicable BSA provisions and relevant judgments.'],
 ['Oral, documentary and electronic evidence','Distinguish testimony, documents and electronic records.','Study foundation, authenticity and conditions of admissibility.','Use the current statutory requirements rather than outdated assumptions.'],
 ['Burden of proof and presumptions','Distinguish the burden of proof from evidential shifts.','Study statutory presumptions and rebuttal where applicable.','Identify the relevant issue and the party who must establish it.'],
 ['Witnesses and examination','Study competence, examination, cross-examination and credibility.','Distinguish questions of admissibility from the weight of evidence.','Check procedural and evidence-law provisions together.']
 ]],
 ['Public International Law',2,'international law public international treaties united nations',[
 ['Sources of international law','Study treaties, customary law and general principles.','Distinguish primary sources from subsidiary means of identifying law.','Read international instruments in their context.'],
 ['States, recognition and jurisdiction','Study statehood, sovereignty, recognition and territorial jurisdiction.','Distinguish different bases of jurisdiction.','Discuss the role of international law in domestic legal systems.'],
 ['Treaties and state responsibility','Study formation, interpretation and termination of treaty obligations.','Compare breach, attribution and consequences of internationally wrongful conduct.','Use the treaty text and applicable international rules.'],
 ['United Nations and dispute settlement','Study the roles of UN organs and international judicial bodies.','Distinguish negotiation, mediation, arbitration and adjudication.','Identify jurisdiction and consent where relevant.'],
 ['Humanitarian and human rights law','Compare international humanitarian law and human rights law.','Study applicable instruments and institutions.','Distinguish legal regimes and the circumstances in which they operate.']
 ]],
 ['Human Rights Law',2,'human rights international human rights constitutional rights',[
 ['Human rights concepts','Study dignity, equality, liberty and non-discrimination.','Compare civil, political, economic, social and cultural rights.','Distinguish human rights instruments from domestic enforcement mechanisms.'],
 ['International human rights framework','Study the Universal Declaration and major human rights covenants.','Distinguish declarations, treaties and monitoring institutions.','Use authoritative instrument texts.'],
 ['National protection mechanisms','Study constitutional rights and the Protection of Human Rights Act.','Identify responsibilities of human rights institutions.','Verify their powers and limitations in the applicable law.'],
 ['Rights of vulnerable groups','Study equality, accessibility and protection from discrimination.','Identify relevant statutes and institutional mechanisms.','Use a rights-based approach while respecting individual circumstances.']
 ]],
 ['Alternative Dispute Resolution',3,'adr arbitration conciliation mediation alternative dispute resolution lok adalat',[
 ['Negotiation and mediation','Compare direct negotiation with facilitated settlement.','Study consent, confidentiality and neutrality.','Identify when a settlement is formalised under applicable law.'],
 ['Arbitration agreement and tribunal','Study arbitration agreement, appointment and jurisdiction of the tribunal.','Distinguish tribunal decisions from settlement by consent.','Read the Arbitration and Conciliation Act and relevant amendments.'],
 ['Arbitral award and enforcement','Study the award, challenge and enforcement framework.','Distinguish review of an award from an ordinary appeal.','Verify statutory grounds, procedure and limitation.'],
 ['Conciliation and Lok Adalat','Compare conciliation with arbitration and court adjudication.','Study the statutory role of legal services authorities and Lok Adalats.','Use the relevant legislation for the effect of a settlement or award.']
 ]],
 ['Intellectual Property Law',2,'intellectual property ipr copyright patents trademarks trade marks designs',[
 ['Copyright','Study protected works, authorship, ownership, exclusive rights and exceptions.','Distinguish expression from ideas as a conceptual issue.','Read the Copyright Act and relevant rules for exact rights and duration.'],
 ['Patents','Study the purpose of patent protection and patentability requirements.','Distinguish invention, application, grant and infringement.','Use current patent legislation for exclusions and procedures.'],
 ['Trade marks and passing off','Study source-identifying marks and the purpose of trade mark protection.','Compare statutory infringement and passing off.','Read the Trade Marks Act and verified decisions.'],
 ['Industrial designs and other rights','Study the distinct subject matter of design protection, geographical indications and confidential information.','Compare protection requirements across regimes.','Identify the relevant law before discussing remedies.']
 ]],
 ['Cyber Law & Data Protection',3,'cyber information technology digital personal data protection privacy',[
 ['Electronic records and transactions','Study the legal recognition of electronic records and signatures under the IT Act.','Distinguish electronic form from substantive validity.','Read statutory exceptions and current rules.'],
 ['Cyber liability and online conduct','Study the legal treatment of unauthorised access and other computer-related conduct.','Distinguish civil contraventions and criminal offences.','Use the exact applicable statutory provision.'],
 ['Privacy and data protection','Study privacy, personal data and responsibilities in data processing.','Read the Digital Personal Data Protection Act and applicable rules or commencement notices.','Distinguish constitutional privacy principles from statutory compliance.'],
 ['Electronic evidence','Study preservation, authenticity and admissibility of electronic records.','Connect IT law with the current evidence law.','Check statutory requirements for the evidence in question.']
 ]],
 ['Commercial & Banking Law',2,'commercial law banking negotiable instruments partnership competition insolvency',[
 ['Negotiable instruments','Study promissory notes, bills of exchange and cheques as distinct instruments.','Compare parties, endorsement, negotiation and discharge.','Read the Negotiable Instruments Act for precise provisions.'],
 ['Partnership and LLP','Study agency, liability and the structure of partnership and limited liability partnerships.','Distinguish the rights of partners and obligations to outsiders.','Use the applicable statute for incorporation and dissolution rules.'],
 ['Competition law','Study anti-competitive agreements, abuse of dominance and regulation of combinations.','Distinguish competition policy from ordinary contract law.','Read current law and regulatory decisions.'],
 ['Insolvency and bankruptcy','Study the purpose of insolvency resolution and creditor participation.','Distinguish resolution, liquidation and individual insolvency.','Verify applicable provisions and procedural rules.']
 ]],
 ['Taxation Law',3,'tax taxation income tax gst indirect tax',[
 ['Tax principles and constitutional basis','Study tax, fee and other public revenue concepts.','Identify the constitutional authority for a levy.','Use applicable legislation for the period under study.'],
 ['Income taxation','Study charge, taxable income, heads of income and deductions as concepts.','Distinguish computation from assessment and collection.','Rates, thresholds and provisions change; check the current law.'],
 ['Goods and services tax','Study supply, input tax credit and the structure of GST.','Distinguish central, state and integrated components as applicable.','Check current notifications, rules and statute for exact rates or eligibility.'],
 ['Assessment, appeals and remedies','Study the process of assessment and dispute resolution.','Distinguish administrative and judicial remedies.','Verify deadlines and jurisdiction in the current legislation.']
 ]],
 ['Interpretation of Statutes',3,'interpretation statute statutory interpretation legislative drafting',[
 ['Literal and purposive approaches','Study the ordinary meaning of words in statutory context.','Compare textual interpretation with purposive reasoning.','Read definitions, structure and the legislative purpose together.'],
 ['Internal and external aids','Study the role of definitions, headings, provisos and schedules.','Distinguish internal text from external interpretive materials.','Identify how authoritative decisions use these aids.'],
 ['Beneficial, penal and taxing statutes','Compare interpretive considerations across different kinds of statute.','Do not treat a general interpretive maxim as an automatic outcome.','Apply the actual language, context and binding precedent.'],
 ['Presumptions and maxims','Study common interpretive presumptions and their limits.','Explain ejusdem generis, noscitur a sociis and harmonious construction in context.','Use examples and verified judgments.']
 ]],
 ['Professional Ethics & Clinical Legal Education',3,'professional ethics advocates act legal aid moot court drafting pleading conveyancing clinical legal education',[
 ['Advocates and professional duties','Study professional obligations toward clients, courts and the legal system.','Distinguish confidentiality, conflicts and duties of candour.','Read the Advocates Act and applicable Bar Council rules.'],
 ['Legal aid and access to justice','Study the purpose of legal services authorities under the 1987 Act.','Connect equal access to justice with constitutional values.','Read the Act for eligibility and institutional responsibilities.'],
 ['Legal research and case briefing','Identify facts, issues, rule, reasoning and outcome in a judgment.','Distinguish the ratio decidendi from observations and case-specific facts.','Verify case citations through the official court portal.'],
 ['Drafting and pleadings','Study the structure, purpose and formal requirements of legal documents.','Distinguish factual statements, legal grounds and requested relief.','Use current procedural rules and training examples.'],
 ['Moot court and examination skills','Frame issues, research relevant authority, prepare arguments and respond to questions.','Use a structured issue, rule, application and conclusion approach.','Cite verified primary legal sources rather than unsupported model-generated cases.']
 ]]
].map(([title,year,aliases,topics],i)=>({id:'subject-'+(i+1),title,year,aliases,topics:topics.map(([title,...points],j)=>({id:'topic-'+(i+1)+'-'+(j+1),title,points}))}));
