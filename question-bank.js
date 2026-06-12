// /question-bank.js

const psrQuestions = [
  {
    id: "psr-1",
    stack: "PSR",
    number: 1,
    prompt: "Under the Civil Service Competency Framework, the competency \"Making Effective Decisions\" is classified under which of the following clusters?",
    options: [
      "People Cluster – Engaging People",
      "Strategic Cluster – Setting Direction",
      "Performance Cluster – Delivering Results",
      "Operational Cluster – Managing Excellence"
    ],
    correctIndex: 1,
    explanation: "The framework outlines 10 competencies grouped into three clusters: Setting Direction (which includes Seeing the Big Picture, Changing and Improving, and Making Effective Decisions); Engaging People; and Delivering Results."
  },
  {
    id: "psr-2",
    stack: "PSR",
    number: 2,
    prompt: "According to the current guidelines for the Drafting of Schemes of Service, what is the revised policy regarding the specification of qualifications for entry-level grades?",
    options: [
      "All qualifications from School Certificate to Degree must be listed chronologically.",
      "Only the basic/lower qualifications should be specified to ensure a broad base.",
      "Only the highest qualification required for the grade should be specified.",
      "Qualifications are no longer specified; only years of experience are required."
    ],
    correctIndex: 2,
    explanation: "The new policy is to specify only the highest qualification in schemes of service for entry grades to simplify requirements and align with modern trends."
  },
  {
    id: "psr-3",
    stack: "PSR",
    number: 3,
    prompt: "In the Civil Service Code, which core value is defined as \"acting solely according to the merits of the case and serving equally well Governments of different political persuasions\"?",
    options: [
      "Objectivity",
      "Integrity",
      "Impartiality",
      "Honesty"
    ],
    correctIndex: 2,
    explanation: "The Code defines impartiality as acting solely on the merits of the case and serving Governments of different political persuasions equally."
  },
  {
    id: "psr-4",
    stack: "PSR",
    number: 4,
    prompt: "Under PSR 2021, a Sabbatical Appointment is a privilege for confirmed officers on GL 15 and above for the purpose of research and professional development. The duration of such an appointment shall be:",
    options: [
      "Six calendar months.",
      "Two years.",
      "12 calendar months.",
      "Not exceeding 24 working days."
    ],
    correctIndex: 2,
    explanation: "Rule 020413 specifies that a Sabbatical Appointment shall be for a period of 12 calendar months."
  },
  {
    id: "psr-5",
    stack: "PSR",
    number: 5,
    prompt: "When drafting a Scheme of Service, how should the requirement for \"Other Related Duties\" be phrased according to the standard formula?",
    options: [
      "To perform any other duties as may be assigned by the Minister.",
      "To perform such other duties directly related to the main duties or related to the delivery of output and results expected from the grade.",
      "To undertake miscellaneous administrative tasks and ad-hoc committee assignments.",
      "To act as a relief officer for subordinates during their period of leave."
    ],
    correctIndex: 1,
    explanation: "The standard formula is to perform such other duties directly related to the main duties or related to the delivery of the output and results expected from the grade."
  },
  {
    id: "psr-6",
    stack: "PSR",
    number: 6,
    prompt: "A Director who focuses on short-term concerns and neglects long-term thinking about evolving and future issues is demonstrating ineffective behavior in which competency?",
    options: [
      "Delivering at Pace",
      "Leading and Communicating",
      "Seeing the Big Picture",
      "Collaborating and Partnering"
    ],
    correctIndex: 2,
    explanation: "For Level 6, ineffective behavior for Seeing the Big Picture involves focusing on short-term concerns and neglecting long-term thinking."
  },
  {
    id: "psr-7",
    stack: "PSR",
    number: 7,
    prompt: "In the Success Profiles framework used for modern recruitment, which element focuses specifically on \"the aptitude or potential to perform to the required standard\"?",
    options: [
      "Strengths",
      "Behaviours",
      "Technical",
      "Ability"
    ],
    correctIndex: 3,
    explanation: "Ability is defined as the aptitude or potential to perform."
  },
  {
    id: "psr-8",
    stack: "PSR",
    number: 8,
    prompt: "According to the Civil Service Handbook and administrative history, the current Public Service Rules originated from which colonial-era regulations?",
    options: [
      "The Civil Service Statutes",
      "The General Orders (G.O.)",
      "The Administrative Mandates",
      "The Whitehall Regulations"
    ],
    correctIndex: 1,
    explanation: "The Nigerian Civil Service rules were originally referred to as General Orders."
  },
  {
    id: "psr-9",
    stack: "PSR",
    number: 9,
    prompt: "If a Permanent Secretary is alleged to have committed a flagrant abuse of rules, who has the duty to draw the attention of the Head of the Civil Service of the Federation to the infractions?",
    options: [
      "The Federal Civil Service Commission",
      "The Minister",
      "The Accountant-General of the Federation",
      "The Director of Human Resources"
    ],
    correctIndex: 1,
    explanation: "It is the duty of the Minister to draw the attention of the Head of the Civil Service to infractions committed by a Permanent Secretary."
  },
  {
    id: "psr-10",
    stack: "PSR",
    number: 10,
    prompt: "The Civil Service Code requires that you must set out facts and relevant issues truthfully and correct any errors as soon as possible. This is a requirement under the core value of:",
    options: [
      "Honesty",
      "Objectivity",
      "Integrity",
      "Professionalism"
    ],
    correctIndex: 0,
    explanation: "Under the value of Honesty, civil servants must set out facts truthfully and correct errors promptly."
  },
  {
    id: "psr-11",
    stack: "PSR",
    number: 11,
    prompt: "An officer permitted to attend an overseas course of instruction and fails to return to Nigeria or resigns within three years of completion shall be required to:",
    options: [
      "Forfeit all outstanding leave and gratuity.",
      "Sign a bond to serve for an additional five years.",
      "Refund to Government all expenses connected with the course.",
      "Be summarily dismissed for gross misconduct."
    ],
    correctIndex: 2,
    explanation: "The officer must refund to Government all expenses connected with the course if they fail to return or resign within three years."
  },
  {
    id: "psr-12",
    stack: "PSR",
    number: 12,
    prompt: "Which competency at Director level involves \"confronting issues and challenging assumptions at the highest levels with delivery partners, stakeholders and clients in an assertive yet constructive way\"?",
    options: [
      "Changing and Improving",
      "Making Effective Decisions",
      "Leading and Communicating",
      "Collaborating and Partnering"
    ],
    correctIndex: 3,
    explanation: "Effective behaviour for Collaborating and Partnering includes confronting issues and challenging assumptions at the highest levels."
  },
  {
    id: "psr-13",
    stack: "PSR",
    number: 13,
    prompt: "According to the revised welfare package, civil servants undergoing training courses lasting one year or more are entitled to a book and project allowance of:",
    options: [
      "N100,000",
      "N125,000",
      "N150,000",
      "N200,000"
    ],
    correctIndex: 2,
    explanation: "Civil servants on courses of one year or more receive N150,000 as book and project allowances."
  },
  {
    id: "psr-14",
    stack: "PSR",
    number: 14,
    prompt: "Under the Scheme of Service guidelines, which of the following is considered a subjective skill that should NOT be included as a qualification requirement?",
    options: [
      "Computer Literacy",
      "Minimum of 3 years' experience",
      "A pleasant personality",
      "A Master's degree in a relevant field"
    ],
    correctIndex: 2,
    explanation: "Subjective traits such as a pleasant personality should not be included in schemes of service."
  },
  {
    id: "psr-15",
    stack: "PSR",
    number: 15,
    prompt: "Investigating Conduct Prejudicial to the Security of the State requires a committee comprising members from:",
    options: [
      "The Police and the Department of State Services.",
      "The Ministry of Defence and the National Intelligence Agency.",
      "The Federal Ministry of Justice and the Office of the Head of the Civil Service.",
      "The Civil Service Management Committee and the Ministry of Interior."
    ],
    correctIndex: 2,
    explanation: "The rule mandates a committee comprising members from the Federal Ministry of Justice and the Office of the Head of the Civil Service of the Federation."
  },
  {
    id: "psr-16",
    stack: "PSR",
    number: 16,
    prompt: "In the Competency Framework, which cluster focuses on efficient, effective and economic use of taxpayers' money?",
    options: [
      "Engaging People",
      "Delivering Results",
      "Setting Direction",
      "Values Cluster"
    ],
    correctIndex: 1,
    explanation: "Delivering Value for Money is part of the Delivering Results cluster."
  },
  {
    id: "psr-17",
    stack: "PSR",
    number: 17,
    prompt: "Any public officer who before appointment was a member of a secret society must:",
    options: [
      "Obtain a waiver from the Minister of Justice.",
      "Renounce membership forthwith by making a statutory declaration.",
      "Disclose membership to the Director of Human Resources for monitoring.",
      "Resign from the Service if the society is politically active."
    ],
    correctIndex: 1,
    explanation: "The officer must renounce membership forthwith by making a statutory declaration."
  },
  {
    id: "psr-18",
    stack: "PSR",
    number: 18,
    prompt: "The definition of Integrity in the Code of Conduct for Public Officers is:",
    options: [
      "Being truthful and open in all official communications.",
      "Putting the obligations of public service above your own personal interests.",
      "Basing advice and decisions on rigorous analysis of evidence.",
      "Treating all colleagues and members of the public with equal respect."
    ],
    correctIndex: 1,
    explanation: "Integrity means putting the obligations of public service above your own personal interests."
  },
  {
    id: "psr-19",
    stack: "PSR",
    number: 19,
    prompt: "If substantive appointment is required for eligibility to a higher post, this condition:",
    options: [
      "Is implied for all promotional posts.",
      "Must be explicitly mentioned in the scheme of service.",
      "Only applies to officers on Grade Levels 01–06.",
      "Can be waived by the Permanent Secretary for exceptional performers."
    ],
    correctIndex: 1,
    explanation: "If substantive appointment is to be a condition for eligibility to a post, this should be mentioned in the scheme of service."
  },
  {
    id: "psr-20",
    stack: "PSR",
    number: 20,
    prompt: "What is the final step in the procedure for amending the Public Service Rules?",
    options: [
      "Validation by the National Council on Establishments.",
      "Ratification by the National Assembly.",
      "Forwarding recommendations to the Federal Executive Council for ratification.",
      "Circulation of the new rules via a Service-wide Circular."
    ],
    correctIndex: 2,
    explanation: "The final step is forwarding the recommendations of the National Council on Establishments to the Federal Executive Council for consideration and ratification."
  },
  {
    id: "psr-21",
    stack: "PSR",
    number: 21,
    prompt: "In the Success Profiles framework, the element of Technical refers to:",
    options: [
      "The ability to operate specific machinery or software.",
      "Knowledge of an activity or subject gained through involvement.",
      "The demonstration of specific professional skills, knowledge, or qualifications.",
      "The innate talents that an individual brings to the role."
    ],
    correctIndex: 2,
    explanation: "Technical is the demonstration of specific professional skills, knowledge, or qualifications."
  },
  {
    id: "psr-22",
    stack: "PSR",
    number: 22,
    prompt: "Which competency behavior is expected of a Director to drive a diverse and collaborative working culture?",
    options: [
      "Encouraging knowledge-is-power culture to maintain hierarchy.",
      "Restricting collaboration to existing relationships to ensure security.",
      "Encouraging openness and approachability, and being supportive of challenge.",
      "Creating cliques within functions to foster loyalty."
    ],
    correctIndex: 2,
    explanation: "Effective behavior includes driving a culture that encourages openness, approachability, and support for challenge."
  },
  {
    id: "psr-23",
    stack: "PSR",
    number: 23,
    prompt: "The Cut-off Mark for promotion is determined by:",
    options: [
      "The Head of the Civil Service of the Federation.",
      "The relevant Ministry's Senior Staff Committee.",
      "The Federal Civil Service Commission.",
      "A joint panel of the Ministry of Finance and Budget."
    ],
    correctIndex: 2,
    explanation: "The Federal Civil Service Commission sets the Cut-off Mark."
  },
  {
    id: "psr-24",
    stack: "PSR",
    number: 24,
    prompt: "In the Civil Service Handbook, disciplinary procedures are primarily described as being:",
    options: [
      "Punitive in nature to deter others.",
      "Corrective and preventive rather than punitive.",
      "A mechanism for the summary dismissal of inefficient staff.",
      "Subject to the discretion of the immediate supervisor."
    ],
    correctIndex: 1,
    explanation: "Disciplinary procedures are primarily corrective and preventive."
  },
  {
    id: "psr-25",
    stack: "PSR",
    number: 25,
    prompt: "What is the standard period of probation for an officer first appointed to a pensionable post in the Federal Public Service?",
    options: [
      "One year.",
      "Six months.",
      "Three years.",
      "Two years."
    ],
    correctIndex: 3,
    explanation: "Officers on probation are required to serve for two years before being confirmed."
  }
];

const frQuestions = [
  {
    id: "fr-1",
    stack: "FR",
    number: 1,
    prompt: "An Accounting Officer is confronted with a complex financial transaction where the interpretation of a specific provision in the Financial Regulations is unclear. According to Chapter 1, what is the mandatory first step for the officer?",
    options: [
      "Exercise administrative discretion and report the decision in the annual account.",
      "Liaise with the Accountant-General of the Federation for clarification.",
      "Seek a formal legal opinion from the Attorney-General of the Federation.",
      "Request an emergency meeting with the Public Accounts Committee."
    ],
    correctIndex: 1,
    explanation: "Accounting Officers must liaise with the Accountant-General when in doubt regarding the interpretation of the provisions of the Regulations."
  },
  {
    id: "fr-2",
    stack: "FR",
    number: 2,
    prompt: "A Federal Mission abroad has invested idle funds in short-term deposits after obtaining the necessary approvals. According to the regulations, how must the accrued interest from such investments be treated?",
    options: [
      "It shall be retained by the Mission to fund emergency consular services.",
      "It shall be used to offset outstanding arrears of the Mission’s local staff.",
      "It shall be held in a below-the-line deposit account for the next financial year.",
      "It shall be classified to the appropriate revenue head and remitted to the Treasury."
    ],
    correctIndex: 3,
    explanation: "Accrued interest shall be classified to the appropriate revenue head and remitted to the Treasury."
  },
  {
    id: "fr-3",
    stack: "FR",
    number: 3,
    prompt: "In the management of standing imprests, what is the prescribed procedure for the holder to obtain replenishment of the funds spent?",
    options: [
      "By the submission of paid vouchers to Sub-Accounting Officers for reimbursement.",
      "By issuing a fresh TF 153A entry to the Treasury.",
      "By deducting the amount spent from the monthly revenue collection.",
      "By applying for a Special Imprest Warrant from the Minister of Finance."
    ],
    correctIndex: 0,
    explanation: "Standing imprests may be replenished by the submission of paid vouchers to Sub-Accounting Officers for reimbursement."
  },
  {
    id: "fr-4",
    stack: "FR",
    number: 4,
    prompt: "A public officer is officially informed that the duplicate keys to a government safe under their custody cannot be located. What is the mandatory immediate action required by the regulations?",
    options: [
      "The officer must personally pay for the advertisement of the loss in a national newspaper.",
      "The officer must borrow the keys from a neighbouring ministry to test the lock.",
      "The loss must be reported immediately to the Accountant-General and the Director, Finance and Accounts.",
      "The lock must be broken in the presence of the Internal Auditor to verify the contents."
    ],
    correctIndex: 2,
    explanation: "Any loss of keys must be reported immediately to the Accountant-General and the Director of Finance and Accounts."
  },
  {
    id: "fr-5",
    stack: "FR",
    number: 5,
    prompt: "An investigation is concluded regarding the loss of a receipt book. According to the regulations, who must approve the report before the particulars of the missing document can be published in the Official Gazette?",
    options: [
      "The Auditor-General for the Federation.",
      "The Accountant-General of the Federation.",
      "The Minister of Finance.",
      "The Chairman, Federal Civil Service Commission."
    ],
    correctIndex: 1,
    explanation: "No lost book or leaflet shall be published in an official gazette without the approval of the Accountant-General."
  },
  {
    id: "fr-6",
    stack: "FR",
    number: 6,
    prompt: "A Director of Finance and Accounts is compiling the list of un-withdrawn deposits remaining in the ministry's accounts at the end of the year. According to the regulations, when is the Accountant-General required to effect the refund of these deposits?",
    options: [
      "At the commencement of a new financial year.",
      "Within 30 days of the receipt of the certified list of depositors.",
      "Before the final closing of the previous year’s annual accounts.",
      "Immediately upon the approval of the Ministry’s Supplementary Budget."
    ],
    correctIndex: 0,
    explanation: "The Accountant-General makes the refund of un-withdrawn deposits at the commencement of a new financial year."
  },
  {
    id: "fr-7",
    stack: "FR",
    number: 7,
    prompt: "A senior officer is being transferred from one pay point to another within the same Ministry. Which document must accompany the Last Pay Certificate to ensure payroll continuity?",
    options: [
      "A copy of the officer’s latest promotion letter.",
      "A letter of indemnity from the officer’s bank.",
      "A bank statement showing the last three months of salary payments.",
      "A certified true copy of the officer's Personal Emolument Records."
    ],
    correctIndex: 3,
    explanation: "A Last Pay Certificate shall be issued together with a certified true copy of Personal Emolument Records."
  },
  {
    id: "fr-8",
    stack: "FR",
    number: 8,
    prompt: "A Self-Accounting unit receives a schedule of transactions from the Treasury. Upon linking the schedule against the account-current, the unit observes discrepancies. What is the mandatory regulatory action?",
    options: [
      "The unit must adjust the figures in its own ledger to match the Treasury's.",
      "The unit must hold the discrepancy in a below-the-line account until the next audit.",
      "The unit shall immediately bring the discrepancies to the attention of the Accountant-General.",
      "The unit must notify the Public Accounts Committee of the observed fraud."
    ],
    correctIndex: 2,
    explanation: "The receiving unit must immediately bring any observed discrepancies to the attention of the Accountant-General."
  },
  {
    id: "fr-9",
    stack: "FR",
    number: 9,
    prompt: "In the context of government financial management, how is Internal Audit defined by the Financial Regulations?",
    options: [
      "A punitive mechanism for detecting fraud after payments are made.",
      "A managerial control which evaluates the effectiveness of other controls.",
      "A subsidiary accounting unit responsible for pension ledgers.",
      "A division of the Budget Office tasked with virement verification."
    ],
    correctIndex: 1,
    explanation: "Internal Audit is a managerial control which functions by measuring and evaluating the effectiveness of the internal control system."
  },
  {
    id: "fr-10",
    stack: "FR",
    number: 10,
    prompt: "Accounting Officers are required to create a Subsidiary Account Pension Unit in their ministries. What is the specific regulatory status of this unit regarding its operations?",
    options: [
      "It shall function independently of the main subsidiary accounts section.",
      "It must be merged with the Personnel Department for staff verification.",
      "It shall be under the direct daily supervision of the Auditor-General.",
      "It functions only during the first month of each financial quarter."
    ],
    correctIndex: 0,
    explanation: "The Subsidiary Account Pension Unit shall function independently of the main subsidiary accounts section."
  },
  {
    id: "fr-11",
    stack: "FR",
    number: 11,
    prompt: "If a conflict of detail arises between a Ministry’s approved Stores Code and the main Financial Regulations, which document takes precedence?",
    options: [
      "The Financial Regulations.",
      "The Public Procurement Act.",
      "The Civil Service Rules.",
      "The Ministry's Stores Code."
    ],
    correctIndex: 3,
    explanation: "If there is a conflict of detail between the approved Stores Code and the main Regulations, the Code shall prevail."
  },
  {
    id: "fr-12",
    stack: "FR",
    number: 12,
    prompt: "A Ministry is managing Unallocated Stores and details of the full landed costs of certain items are not immediately available. Which official must specifically approve the use of the last known price method for taking articles on charge?",
    options: [
      "The Accountant-General of the Federation.",
      "The Auditor-General for the Federation.",
      "The Minister of Finance.",
      "The Accounting Officer of the Ministry."
    ],
    correctIndex: 2,
    explanation: "Taking articles on charge at the last known price requires the specific approval of the Minister of Finance."
  },
  {
    id: "fr-13",
    stack: "FR",
    number: 13,
    prompt: "The Price Adjustment Account is used in store accounting. What is its primary purpose?",
    options: [
      "To fund the purchase of emergency stationery items.",
      "To accommodate differences between actual costs and fixed prices of issues.",
      "To record the personal assets of the Storekeeper during audits.",
      "To track the depreciation of government vehicles over five years."
    ],
    correctIndex: 1,
    explanation: "The account accommodates differences between the total costs and the fixed prices of issues."
  },
  {
    id: "fr-14",
    stack: "FR",
    number: 14,
    prompt: "During a formal hand-over exercise involving a senior store officer, the Valuable and Attractive Stores Register is presented. What is the mandatory verification requirement for items in this register?",
    options: [
      "A hundred per cent check of all items.",
      "A random sampling of 10% of the total inventory value.",
      "A verification of quantity only, without regard to monetary value.",
      "A visual inspection of the store shelves by the Internal Auditor."
    ],
    correctIndex: 0,
    explanation: "Items in the Valuable and Attractive Stores Register shall be subject to a hundred per cent check."
  },
  {
    id: "fr-15",
    stack: "FR",
    number: 15,
    prompt: "A Director is being queried for a financial loss. The Accounting Officer must decide whether to impose a surcharge. What is the regulatory nature of a surcharge?",
    options: [
      "It is a criminal sanction that leads to automatic imprisonment.",
      "It is a disciplinary measure that must be approved by the Head of Service.",
      "It is an administrative fine that can only be imposed by a court of law.",
      "It is not a disciplinary measure and can be made at any time regardless of other proceedings."
    ],
    correctIndex: 3,
    explanation: "A surcharge is not a disciplinary measure and can be made at any time whether or not disciplinary proceedings are being taken."
  },
  {
    id: "fr-16",
    stack: "FR",
    number: 16,
    prompt: "Following a public auction of unserviceable stores, the officer in charge must dispose of the proceeds. To where must the net proceeds be paid after deducting the auctioneer's commission?",
    options: [
      "To the Ministry's Private Welfare Fund.",
      "Directly to the Office of the Accountant-General in Abuja.",
      "To the nearest Sub-Treasury or Central Pay Office.",
      "To the personal bank account of the Accounting Officer for safekeeping."
    ],
    correctIndex: 2,
    explanation: "Net proceeds from an auction must be paid to the nearest Sub-Treasury or Central Pay Office."
  },
  {
    id: "fr-17",
    stack: "FR",
    number: 17,
    prompt: "The Procurement Planning Committee of a Ministry is tasked with ensuring economy of scale. Which of the following is an explicit duty of this committee?",
    options: [
      "Opening the financial proposals of bidders in a public session.",
      "Prescribing methods for obtaining procurements within the Act.",
      "Issuing Certificates of No Objection for contracts above N100 million.",
      "Negotiating the unit rates for staff-months with consultants."
    ],
    correctIndex: 1,
    explanation: "The Procurement Planning Committee prescribes methods of obtaining procurements within the provisions of the Act."
  },
  {
    id: "fr-18",
    stack: "FR",
    number: 18,
    prompt: "A procuring entity has received technical and financial proposals for a consultancy service. What is the mandatory treatment of the financial proposals until the evaluations are concluded?",
    options: [
      "They shall remain sealed and kept in a secure bid box.",
      "They shall be opened and scanned into the GIFMIS system immediately.",
      "They shall be forwarded to the Minister of Finance for preliminary review.",
      "They shall be checked by the Internal Auditor for arithmetical errors."
    ],
    correctIndex: 0,
    explanation: "Financial proposals shall remain sealed and kept in a secure bid box until they are opened publicly."
  },
  {
    id: "fr-19",
    stack: "FR",
    number: 19,
    prompt: "A Ministry has accorded a margin of preference to a domestic consultant during a selection process. Where must this calculation be explicitly recorded?",
    options: [
      "In the annual return of Arrears of Revenue.",
      "On the official notice board of the Bureau of Public Procurement.",
      "In a confidential letter to the President.",
      "In the records of the procurement proceedings."
    ],
    correctIndex: 3,
    explanation: "Any margin of preference accorded to domestic consultants shall be reflected in the records of procurement proceedings."
  },
  {
    id: "fr-20",
    stack: "FR",
    number: 20,
    prompt: "A Head of Finance and Accounts fails to keep the ministry's ledger accounts up to date. If no financial losses are involved, what is the prescribed regulatory sanction?",
    options: [
      "Indefinite suspension from the civil service without pay.",
      "A surcharge of 25% of the total overhead expenditure for that month.",
      "The officer shall be seriously warned and charged for gross misconduct.",
      "Immediate transfer to a non-self-accounting field station."
    ],
    correctIndex: 2,
    explanation: "Where no losses are involved, the officer shall be seriously warned and charged for gross misconduct."
  },
  {
    id: "fr-21",
    stack: "FR",
    number: 21,
    prompt: "A public officer is involved in the remittance of cash to another unit. What is the mandatory timeframe for the officer to acknowledge the receipt of such a remittance?",
    options: [
      "Within 7 days.",
      "Within 30 days.",
      "Within 48 hours.",
      "Within 14 working days."
    ],
    correctIndex: 1,
    explanation: "A public officer who fails to acknowledge the receipts of cash remittances within 30 days shall be queried."
  },
  {
    id: "fr-22",
    stack: "FR",
    number: 22,
    prompt: "A Treasury Circular directs Agencies and Parastatals to align their accounting policies with the Federal Government. Which standard must be the basis for this alignment?",
    options: [
      "IPSAS Standards.",
      "The United Nations Financial Reporting Manual.",
      "The Nigerian Commercial Accounting Code.",
      "The World Bank Fiduciary Framework for Africa."
    ],
    correctIndex: 0,
    explanation: "Agencies and Parastatals are to align their accounting policies with approved Federal Government policies in line with IPSAS Standards."
  },
  {
    id: "fr-23",
    stack: "FR",
    number: 23,
    prompt: "Agencies and Parastatals that have not yet fully migrated to the IPSAS Accrual basis of accounting are given a specific instruction by the Treasury. What is this instruction?",
    options: [
      "To wait for the conclusion of the current five-year strategic plan.",
      "To apply for a waiver from the National Assembly.",
      "To migrate only when a new Auditor-General is appointed.",
      "To migrate to IPSAS Accrual immediately."
    ],
    correctIndex: 3,
    explanation: "Agencies and Parastatals that are yet to fully migrate to IPSAS Accrual are to do so immediately."
  },
  {
    id: "fr-24",
    stack: "FR",
    number: 24,
    prompt: "During the April 2024 World Bank Mission, Project Implementation Units committed to a specific deadline for preparing their FY2023 annual financial statements. What was this deadline?",
    options: [
      "March 31, 2024.",
      "June 30, 2024.",
      "April 10, 2024.",
      "May 17, 2024."
    ],
    correctIndex: 2,
    explanation: "All PIUs and the PCU committed to prepare their annual financial statements by April 10, 2024."
  },
  {
    id: "fr-25",
    stack: "FR",
    number: 25,
    prompt: "A public officer sustains a loss of government funds through negligence or incompetence. According to the codification of offences, what is the prescribed mandatory administrative sanction?",
    options: [
      "Surcharge of 10% and demotion by two grade levels.",
      "Total recovery of the amount and removal from the schedule.",
      "Indefinite interdiction and reporting to the EFCC.",
      "Forfeiture of all retirement benefits and pensions."
    ],
    correctIndex: 1,
    explanation: "For loss of funds through negligence or incompetence, the amount shall be recovered and the officer removed from the schedule."
  }
];

const currentAffairsQuestions = [
  {
    id: "current-affairs-1",
    stack: "Current Affairs",
    number: 1,
    prompt: "In the new expanded 48-team format for the 2026 World Cup, what is the specific progression rule for the knockout Round of 32?",
    options: [
      "The top two teams from 16 groups advance automatically.",
      "Only the winners of the 12 groups and the four best second-place teams advance.",
      "The top two teams from each of the 12 groups, plus the eight best third-place teams, qualify.",
      "The top three teams from each of the 8 groups advance to a single-elimination bracket."
    ],
    correctIndex: 2,
    explanation: "The expanded format includes 12 groups of four; the top two from each group and the eight best third-place finishers advance to the knockout Round of 32."
  },
  {
    id: "current-affairs-2",
    stack: "Current Affairs",
    number: 2,
    prompt: "Which specific legal instrument officially established Abuja as Nigeria’s new Federal Capital in 1976?",
    options: [
      "Federal Capital Territory Decree No. 6",
      "The 1979 Constitution of the Federal Republic",
      "The FCTA Reform Act of 2004",
      "Statutory Appropriation Bill No. 128"
    ],
    correctIndex: 0,
    explanation: "Abuja was established on 4 February 1976 by virtue of the Federal Capital Territory Decree No. 6."
  },
  {
    id: "current-affairs-3",
    stack: "Current Affairs",
    number: 3,
    prompt: "Under the 2026 Federal Government Proposed Budget, how much is allocated for capital investment in the Infrastructure sector?",
    options: [
      "N6.69 trillion",
      "N5.71 trillion",
      "N2.56 trillion",
      "N3.49 trillion"
    ],
    correctIndex: 1,
    explanation: "Infrastructure followed Security & Defence in the 2026 fiscal framework with N5.71 trillion."
  },
  {
    id: "current-affairs-4",
    stack: "Current Affairs",
    number: 4,
    prompt: "Which African river is Morocco’s longest but remains intermittently dry for much of the year?",
    options: [
      "Kuiseb River",
      "Swakop River",
      "Senegal River",
      "Draa River"
    ],
    correctIndex: 3,
    explanation: "The Draa River is Morocco’s longest river but is often dry outside the rainy season."
  },
  {
    id: "current-affairs-5",
    stack: "Current Affairs",
    number: 5,
    prompt: "The current African Union flag features a circle of stars on a dark-green background. What do these stars specifically represent?",
    options: [
      "The seven aspirations of Agenda 2063.",
      "The five geographical regions of Africa.",
      "The 55 Member States of the Union.",
      "The number of official AU languages."
    ],
    correctIndex: 2,
    explanation: "The flag features 55 gold stars representing each Member State of the African Union."
  },
  {
    id: "current-affairs-6",
    stack: "Current Affairs",
    number: 6,
    prompt: "What is the official name of the survival strategy proposed by ECOWAS in May 2026 to reposition the region against democratic setbacks and security threats?",
    options: [
      "ECOWAS Vision 2050 Unity Accord",
      "Compact of the Future of Regional Integration",
      "The West Africa Sahel-Coast Strategy",
      "The Citizen-Centered Integration Framework"
    ],
    correctIndex: 1,
    explanation: "The Compact of the Future of Regional Integration was presented as a strategy to rebuild trust between states and citizens."
  },
  {
    id: "current-affairs-7",
    stack: "Current Affairs",
    number: 7,
    prompt: "According to FIFA’s socio-economic impact analysis, the 2026 World Cup is projected to contribute approximately how much to the total GDP of the three host nations?",
    options: [
      "$17.2 billion",
      "$11.0 billion",
      "$25.5 billion",
      "$5.5 billion"
    ],
    correctIndex: 0,
    explanation: "The tournament is projected to contribute $17.2 billion to GDP."
  },
  {
    id: "current-affairs-8",
    stack: "Current Affairs",
    number: 8,
    prompt: "Under the structural framework of the Abuja Metropolitan Management Council, which authority is responsible for appointing the Director-General?",
    options: [
      "The FCT Minister",
      "The FCT Permanent Secretary",
      "The Chairman of the Senate Committee on FCT",
      "The President of Nigeria"
    ],
    correctIndex: 3,
    explanation: "The Chief Executive Officer of the AMMC is appointed by the President."
  },
  {
    id: "current-affairs-9",
    stack: "Current Affairs",
    number: 9,
    prompt: "The Federal Civil Service Commission unveiled its first strategic plan. What is the designated period covered by this plan?",
    options: [
      "2024–2028",
      "2025–2030",
      "2026–2030",
      "2026–2035"
    ],
    correctIndex: 2,
    explanation: "The first-ever strategic plan covers the period 2026–2030."
  },
  {
    id: "current-affairs-10",
    stack: "Current Affairs",
    number: 10,
    prompt: "Which of the following is recognized as the second longest river in the world, flowing northwards through eleven different nations?",
    options: [
      "The Congo River",
      "The Nile River",
      "The Amazon River",
      "The Zambezi River"
    ],
    correctIndex: 1,
    explanation: "The Nile is 6,650 km long and the second longest in the world after the Amazon."
  },
  {
    id: "current-affairs-11",
    stack: "Current Affairs",
    number: 11,
    prompt: "Under the African Union’s Agenda 2063 flagship projects, which city is the designated headquarters for the proposed African Central Bank?",
    options: [
      "Abuja, Nigeria",
      "Accra, Ghana",
      "Cairo, Egypt",
      "Addis Ababa, Ethiopia"
    ],
    correctIndex: 0,
    explanation: "The African Central Bank is planned to be headquartered in Abuja, Nigeria."
  },
  {
    id: "current-affairs-12",
    stack: "Current Affairs",
    number: 12,
    prompt: "According to the finalized Team Base Camp training sites footprint, how many teams will be located within Mexico during the 2026 World Cup?",
    options: [
      "2 teams",
      "39 teams",
      "16 teams",
      "7 teams"
    ],
    correctIndex: 3,
    explanation: "FIFA confirmed that 7 teams will be based in Mexico."
  },
  {
    id: "current-affairs-13",
    stack: "Current Affairs",
    number: 13,
    prompt: "In May 2026, the FCTA reactivated a joint security task force to combat kidnapping and criminal hideouts in the capital. What is this operation called?",
    options: [
      "Operation Clean Abuja",
      "Operation Sweep Abuja",
      "Operation Sentinel FCT",
      "FCT Security Synergy Squad"
    ],
    correctIndex: 1,
    explanation: "Operation Sweep Abuja was reactivated in May 2026."
  },
  {
    id: "current-affairs-14",
    stack: "Current Affairs",
    number: 14,
    prompt: "What percentage of global energy usage is transported through the Strait of Hormuz?",
    options: [
      "5%–10%",
      "15%",
      "20%–25%",
      "40%–50%"
    ],
    correctIndex: 2,
    explanation: "The Strait of Hormuz transports 20%–25% of global energy usage."
  },
  {
    id: "current-affairs-15",
    stack: "Current Affairs",
    number: 15,
    prompt: "How many key aspirations serve as the building blocks for the African Union’s Agenda 2063: The Africa We Want?",
    options: [
      "Seven aspirations",
      "Five aspirations",
      "Ten aspirations",
      "Twelve aspirations"
    ],
    correctIndex: 0,
    explanation: "Agenda 2063 is built upon seven key aspirations."
  },
  {
    id: "current-affairs-16",
    stack: "Current Affairs",
    number: 16,
    prompt: "Guided by the Ezulwini Consensus, what is Africa's specific demand regarding representation on an expanded UN Security Council?",
    options: [
      "One permanent seat with rotating veto power.",
      "Three permanent seats with no veto power.",
      "Five non-permanent seats only.",
      "At least two permanent seats with all rights and five non-permanent seats."
    ],
    correctIndex: 3,
    explanation: "The African Union demands at least two permanent seats and five non-permanent seats."
  },
  {
    id: "current-affairs-17",
    stack: "Current Affairs",
    number: 17,
    prompt: "Which host city will feature 9 matches during the 2026 FIFA World Cup, the highest number among all participating stadiums?",
    options: [
      "New York New Jersey",
      "Mexico City",
      "Dallas",
      "Toronto"
    ],
    correctIndex: 2,
    explanation: "Dallas Stadium will host 9 matches."
  },
  {
    id: "current-affairs-18",
    stack: "Current Affairs",
    number: 18,
    prompt: "In the FCTA’s 2013 ministerial platform, what was the reduction in the number of litigation cases between 2011 and 2012?",
    options: [
      "From 1,000 cases to 500 cases.",
      "From 1,700 cases to 800 cases.",
      "From 3,000 cases to 1,500 cases.",
      "From 5,000 cases to 2,000 cases."
    ],
    correctIndex: 1,
    explanation: "Litigation was reduced from 1,700 cases to 800 cases."
  },
  {
    id: "current-affairs-19",
    stack: "Current Affairs",
    number: 19,
    prompt: "According to World Bank reports on early childhood development in Nigeria, approximately how many children are born in the country every year?",
    options: [
      "7 million",
      "3.5 million",
      "1.2 million",
      "10.8 million"
    ],
    correctIndex: 0,
    explanation: "Nigeria records approximately 7 million births annually."
  },
  {
    id: "current-affairs-20",
    stack: "Current Affairs",
    number: 20,
    prompt: "Which African Union organ is a specialized technical office based in Yaoundé, Cameroon, responsible for coordinating the African Games?",
    options: [
      "Pan-African Sport Architecture",
      "STC on Youth, Culture and Sports",
      "African Union Sport Development Agency",
      "African Union Sport Council"
    ],
    correctIndex: 3,
    explanation: "The African Union Sport Council coordinates continental sport policy and the African Games."
  },
  {
    id: "current-affairs-21",
    stack: "Current Affairs",
    number: 21,
    prompt: "For the 2026 World Cup, which body is responsible for making notable rule changes such as cracking down on substitutions and timeouts?",
    options: [
      "The FIFA Executive Committee",
      "The Global Refereeing Council",
      "The International Football Association Board",
      "The World Cup Organizing Committee"
    ],
    correctIndex: 2,
    explanation: "IFAB is responsible for rule changes affecting the game."
  },
  {
    id: "current-affairs-22",
    stack: "Current Affairs",
    number: 22,
    prompt: "Within the Federal Capital Development Authority, which department is described as the apex body whose functions pivot the physical development of the FCT?",
    options: [
      "Engineering Services Department",
      "Department of Urban and Regional Planning",
      "Department of Development Control",
      "Public Building Department"
    ],
    correctIndex: 1,
    explanation: "The Department of Urban and Regional Planning is the apex department for physical planning and monitoring."
  },
  {
    id: "current-affairs-23",
    stack: "Current Affairs",
    number: 23,
    prompt: "What is the total projected expenditure for Nigeria’s 2026 Federal Government Proposed Budget?",
    options: [
      "N58.47 trillion",
      "N33.19 trillion",
      "N23.85 trillion",
      "N10.75 trillion"
    ],
    correctIndex: 0,
    explanation: "The 2026 proposed budget framework outlines a total expenditure of N58.47 trillion."
  },
  {
    id: "current-affairs-24",
    stack: "Current Affairs",
    number: 24,
    prompt: "In what year did Morocco officially rejoin the African Union after having left its predecessor in 1984?",
    options: [
      "1991",
      "2002",
      "2011",
      "2017"
    ],
    correctIndex: 3,
    explanation: "Morocco rejoined the AU on 30 January 2017."
  },
  {
    id: "current-affairs-25",
    stack: "Current Affairs",
    number: 25,
    prompt: "What was the official theme of the African Union for the year 2023?",
    options: [
      "Year of Nutrition and Food Security",
      "Acceleration of AfCFTA Implementation",
      "Silencing the Guns by 2030",
      "Arts, Culture and Heritage"
    ],
    correctIndex: 1,
    explanation: "The 2023 AU theme focused on Acceleration of the African Continental Free Trade Area Implementation."
  }
];

const educationOfficersQuestions = [
  {
    id: "education-officers-1",
    stack: "Cadre-specific",
    number: 1,
    prompt: "In Bloom’s Taxonomy, which cognitive level is specifically characterized by the ability to break down material into component parts so that its organizational structure may be understood?",
    options: [
      "Evaluation",
      "Analysis",
      "Synthesis",
      "Application"
    ],
    correctIndex: 1,
    explanation: "Analysis involves breaking down information into parts, exploring relationships, and understanding the organizational structure."
  },
  {
    id: "education-officers-2",
    stack: "Cadre-specific",
    number: 2,
    prompt: "According to the 2025 Spotlight Report, what is the primary factor identified as a disproportionate cause of school dropout and absenteeism for girls in rural and semi-urban Nigerian schools?",
    options: [
      "A lack of interest in science-based subjects.",
      "Excessive focus on vocational enterprise training.",
      "The transition from mother-tongue instruction to English.",
      "Inadequate sanitation and menstrual hygiene facilities."
    ],
    correctIndex: 3,
    explanation: "The lack of basic facilities, particularly sanitation, disproportionately affects girls during menstruation, leading directly to absenteeism and dropouts."
  },
  {
    id: "education-officers-3",
    stack: "Cadre-specific",
    number: 3,
    prompt: "The Flipped Classroom model, an emergent digital pedagogy, is defined by which of the following instructional sequences?",
    options: [
      "Teachers lecture in the physical classroom and assign digital simulations as weekend homework.",
      "Students are grouped strictly by their Zone of Proximal Development for all classroom activities.",
      "Content is delivered outside of class while class time is used for active engagement and problem-solving.",
      "Evaluators use Computer Based Tests to replace all internal formative assessments."
    ],
    correctIndex: 2,
    explanation: "The flipped classroom model reverses traditional methods by moving content delivery outside of class to optimize in-class time for interactive application."
  },
  {
    id: "education-officers-4",
    stack: "Cadre-specific",
    number: 4,
    prompt: "Under the National Policy on Education, the government mandates that proprietors of schools must provide which specific support service to ensure holistic learner development?",
    options: [
      "An adequate number of guidance counsellors.",
      "Free technological gadgets for all low-income students.",
      "Mandatory annual overseas exchange programmes for teachers.",
      "Bi-weekly political enlightenment rallies for senior students."
    ],
    correctIndex: 0,
    explanation: "The NPE stipulates that school proprietors shall provide an adequate number of guidance counsellors."
  },
  {
    id: "education-officers-5",
    stack: "Cadre-specific",
    number: 5,
    prompt: "Which of the following describes a major goal of Sustainable Development Goal 4 in the Nigerian context by 2030?",
    options: [
      "Ensuring that 100% of the national budget is allocated to secondary education.",
      "The complete elimination of all private-sector participation in basic education.",
      "Achieving an 80% literacy rate exclusively for the male population in the North East.",
      "Guaranteeing inclusive, equitable, and qualitative education for all citizens."
    ],
    correctIndex: 3,
    explanation: "SDG 4 aims at ensuring inclusive and equitable quality education and promoting lifelong learning opportunities for all."
  },
  {
    id: "education-officers-6",
    stack: "Cadre-specific",
    number: 6,
    prompt: "In educational administration, the Mixed Scanning model of decision-making is often called humble decision-making because it:",
    options: [
      "Relies entirely on the consensus of junior officers before any action is taken.",
      "Combines rational, high-level policy choices with smaller, flexible incremental steps.",
      "Rejects the use of data in favour of traditional and cultural precedents.",
      "Eliminates the need for a formal hierarchy in the Ministry of Education."
    ],
    correctIndex: 1,
    explanation: "Mixed scanning unites rational comprehensiveness with the flexibility of incrementalism to handle complexity."
  },
  {
    id: "education-officers-7",
    stack: "Cadre-specific",
    number: 7,
    prompt: "The Teachers Code of Conduct identifies facilitating, aiding, or abetting examination malpractice as:",
    options: [
      "An act of professional misconduct.",
      "A minor administrative lapse punishable by a simple warning.",
      "A recommended strategy for improving a school's global ranking.",
      "An inevitable consequence of inadequate teacher remuneration."
    ],
    correctIndex: 0,
    explanation: "The Code explicitly adjudges examination malpractice and its facilitation as acts of professional misconduct."
  },
  {
    id: "education-officers-8",
    stack: "Cadre-specific",
    number: 8,
    prompt: "Which cognitive level in Bloom’s Taxonomy involves making judgments about the value of ideas or materials based on specific criteria?",
    options: [
      "Knowledge",
      "Comprehension",
      "Evaluation",
      "Synthesis"
    ],
    correctIndex: 2,
    explanation: "Evaluation is the process of appraising or judging the value of material for a given purpose."
  },
  {
    id: "education-officers-9",
    stack: "Cadre-specific",
    number: 9,
    prompt: "According to the Federal Ministry of Education's working figures, approximately how many Nigerian children remain out of school?",
    options: [
      "2.5 million",
      "10.5 million",
      "25.0 million",
      "40.5 million"
    ],
    correctIndex: 1,
    explanation: "The Federal Ministry of Education figures state that approximately 10.5 million Nigerian children remain out of school."
  },
  {
    id: "education-officers-10",
    stack: "Cadre-specific",
    number: 10,
    prompt: "Inclusive Education is best defined as a system that:",
    options: [
      "Provides opportunities for all citizens to be enrolled in school regardless of physical disability, religion, or social status.",
      "Focuses exclusively on the education of the girl-child in the North East.",
      "Requires all students to master at least three Nigerian languages before graduation.",
      "Merges primary and secondary levels into a single 10-year basic education block."
    ],
    correctIndex: 0,
    explanation: "Inclusive education provides access for all citizens irrespective of gender, religion, status, or physical disability."
  },
  {
    id: "education-officers-11",
    stack: "Cadre-specific",
    number: 11,
    prompt: "Which recent legislative innovation establishes a National Council on Climate Change and integrates environmental sustainability into the school curricula?",
    options: [
      "The National Teacher Policy 2019.",
      "The Child Right Act 2003.",
      "The Violence Against Persons Prohibition Act.",
      "Nigeria's Climate Change Act 2021."
    ],
    correctIndex: 3,
    explanation: "The Climate Change Act 2021 requires the integration of climate education into school curricula and establishes a National Council on Climate Change."
  },
  {
    id: "education-officers-12",
    stack: "Cadre-specific",
    number: 12,
    prompt: "In the context of high-stakes exams, one of the specific goals of migrating to Computer Based Tests as outlined in the NPE is to:",
    options: [
      "Increase the cost of examination fees for private candidates.",
      "Ensure that only tech-savvy students are admitted to universities.",
      "Eliminate intractable problems associated with traditional Paper Pencil Tests.",
      "Replace all oral and practical assessments with digital multiple-choice questions."
    ],
    correctIndex: 2,
    explanation: "A core goal of assessment innovation in the NPE is to improve credibility by migrating to CBT to eliminate PPT-related problems."
  },
  {
    id: "education-officers-13",
    stack: "Cadre-specific",
    number: 13,
    prompt: "As a Senior Education Officer, you observe that a teacher is using Dynamic Scaffolding. This is best implemented through:",
    options: [
      "Rigidly adhering to a one-year lesson plan regardless of student progress.",
      "Adaptive learning platforms that tailor the difficulty of tasks to a student's current performance.",
      "Providing the same level of assistance to all students in a large class.",
      "Eliminating all forms of teacher-student interaction to foster independent study."
    ],
    correctIndex: 1,
    explanation: "Modern digital scaffolding involves using adaptive tools to keep students within their Zone of Proximal Development."
  },
  {
    id: "education-officers-14",
    stack: "Cadre-specific",
    number: 14,
    prompt: "Under the TRCN Act, the Teachers Tribunal possesses legal powers equivalent to which of the following?",
    options: [
      "A Federal High Court.",
      "A State Magistrate Court.",
      "The National Industrial Court only.",
      "A Customary Court of Appeal."
    ],
    correctIndex: 0,
    explanation: "The TRCN Act grants the Teachers Tribunal the legal powers of a Federal High Court."
  },
  {
    id: "education-officers-15",
    stack: "Cadre-specific",
    number: 15,
    prompt: "The Manpower Requirement Approach to educational planning is primarily focused on:",
    options: [
      "Meeting the aggregate demand of all citizens who desire education as a right.",
      "Calculating the direct rate of return on investment for the government.",
      "Reducing the total number of teachers to save on administrative costs.",
      "Projecting educational facilities to train the specific personnel required by different economic sectors."
    ],
    correctIndex: 3,
    explanation: "This approach links educational output to the specific labor needs of the economy."
  },
  {
    id: "education-officers-16",
    stack: "Cadre-specific",
    number: 16,
    prompt: "Which major challenge to educational planning in Nigeria is identified as causing distortions in development plans and the discontinuation of external aid projects?",
    options: [
      "The transition to a three-tier system of government.",
      "An over-reliance on the Social Demand Approach.",
      "Political instability and strained political conditions.",
      "The lack of standardized testing at the junior secondary level."
    ],
    correctIndex: 2,
    explanation: "Political instability causes significant distortions in planning and the postponement of external assistance."
  },
  {
    id: "education-officers-17",
    stack: "Cadre-specific",
    number: 17,
    prompt: "In Bloom’s Taxonomy, which keyword is most associated with the Synthesis level?",
    options: [
      "Solve",
      "Create",
      "List",
      "Appraise"
    ],
    correctIndex: 1,
    explanation: "Synthesis involves building a new structure or pattern; create is a core keyword."
  },
  {
    id: "education-officers-18",
    stack: "Cadre-specific",
    number: 18,
    prompt: "Equitable Education refers to a situation where:",
    options: [
      "Every student is given exactly the same amount of financial aid regardless of need.",
      "Learners are given equal opportunities and a level playing ground in teaching, facilities, and assessment.",
      "Private schools are forced to adopt the same fee structure as public schools.",
      "All curriculum content is restricted to the three major Nigerian languages."
    ],
    correctIndex: 1,
    explanation: "Equitable education implies equality of opportunity and a level playing field for all learners."
  },
  {
    id: "education-officers-19",
    stack: "Cadre-specific",
    number: 19,
    prompt: "Guidance and Counselling services are essential because they:",
    options: [
      "Automatically guarantee a 100% pass rate in external examinations.",
      "Replace the need for traditional classroom discipline and rules.",
      "Serve as the primary mechanism for collecting school fees from parents.",
      "Support the development of a student's self-concept and psychosocial adjustment."
    ],
    correctIndex: 3,
    explanation: "Counselling is vital for developing a student's self-concept and addressing psychosocial problems that affect academic performance."
  },
  {
    id: "education-officers-20",
    stack: "Cadre-specific",
    number: 20,
    prompt: "Which planning approach examines the size of the relevant age group to provide education as a social service driven by the demand of the populace?",
    options: [
      "Cost-Benefit Approach",
      "Manpower Requirement Approach",
      "Social Demand Approach",
      "Efficiency-Output Approach"
    ],
    correctIndex: 2,
    explanation: "The social demand approach treats education as a right and is based on aggregate demand of the relevant age group."
  },
  {
    id: "education-officers-21",
    stack: "Cadre-specific",
    number: 21,
    prompt: "If a head of an educational institution fails to report a known case of professional misconduct to the TRCN, they are liable to which penalty?",
    options: [
      "Immediate dismissal from the Civil Service without an investigation.",
      "A fine of N1,000 or imprisonment for three months.",
      "A fine of N50,000 and forfeiture of all seniority.",
      "Compulsory relocation to a rural school for five years."
    ],
    correctIndex: 1,
    explanation: "The Act stipulates a fine of N1,000 or three months imprisonment for heads of institutions who fail to report breaches."
  },
  {
    id: "education-officers-22",
    stack: "Cadre-specific",
    number: 22,
    prompt: "The AGILE project supported by the World Bank is designed to:",
    options: [
      "Improve the delivery of vocational skills and empowerment to adolescent girls.",
      "Replace the formal secondary school system with home-based digital learning.",
      "Standardize the recruitment process for Category A teachers nationwide.",
      "Focus exclusively on the payment of examination fees for boys in the South."
    ],
    correctIndex: 0,
    explanation: "The AGILE programme helps to empower adolescent girls through education."
  },
  {
    id: "education-officers-23",
    stack: "Cadre-specific",
    number: 23,
    prompt: "What is the mandated teacher-student ratio for practical works in a Technical College according to the NPE?",
    options: [
      "1:10",
      "1:15",
      "1:35",
      "1:20"
    ],
    correctIndex: 3,
    explanation: "The NPE mandates a ratio of 1:20 for practical works in technical colleges."
  },
  {
    id: "education-officers-24",
    stack: "Cadre-specific",
    number: 24,
    prompt: "In Bloom’s Taxonomy, the Knowledge level is best defined as:",
    options: [
      "The ability to use learned material in new and concrete situations.",
      "The ability to grasp the meaning of material.",
      "The remembering of previously learned material, such as specific facts.",
      "The ability to put parts together to form a new whole."
    ],
    correctIndex: 2,
    explanation: "The Knowledge level represents recalling or remembering facts."
  },
  {
    id: "education-officers-25",
    stack: "Cadre-specific",
    number: 25,
    prompt: "The NEMIS was established to:",
    options: [
      "Serve as a portal for teachers to pay their annual TRCN dues.",
      "Provide a credible and up-to-date data system for effective planning and service delivery.",
      "Replace the Federal Ministry of Education's Inspectorate Division.",
      "Monitor the political affiliations of all senior management officers."
    ],
    correctIndex: 1,
    explanation: "The NPE emphasizes NEMIS and SEMIS to ensure credible data management for the education sector."
  }
];

const medicalLaboratoryScienceQuestions = [
  {
    id: "medical-laboratory-science-1",
    stack: "Cadre-specific",
    number: 1,
    prompt: "Why is a 24-hour urine collection required for some chemical analyses?",
    options: [
      "To make the laboratory scientist work harder",
      "To account for diurnal variation in chemical concentrations",
      "To ensure the specimen is as dilute as possible",
      "Because the containers are only sold in large sizes"
    ],
    correctIndex: 1,
    explanation: "Many analytes change concentration throughout the day, necessitating a 24-hour pool for accuracy."
  },
  {
    id: "medical-laboratory-science-2",
    stack: "Cadre-specific",
    number: 2,
    prompt: "A senior scientist notes Diurnal Variation in a patient's cortisol levels. This means:",
    options: [
      "The level is the same at all times of the day",
      "The levels fluctuate predictably during a 24-hour cycle",
      "The patient is allergic to daylight",
      "The test was performed incorrectly"
    ],
    correctIndex: 1,
    explanation: "Diurnal variation refers to fluctuations that occur during each day."
  },
  {
    id: "medical-laboratory-science-3",
    stack: "Cadre-specific",
    number: 3,
    prompt: "In neonates, the Clinitest is used to detect:",
    options: [
      "Only glucose",
      "Reducing substances, such as galactose",
      "The presence of Vitamin C",
      "The pH of the amniotic fluid"
    ],
    correctIndex: 1,
    explanation: "Clinitest is used in infants to screen for sugars other than glucose."
  },
  {
    id: "medical-laboratory-science-4",
    stack: "Cadre-specific",
    number: 4,
    prompt: "A lipemic specimen is characterised by:",
    options: [
      "A bright red colour due to hemolysis",
      "A cloudy or milky appearance due to excess fats",
      "The presence of many small bubbles",
      "A very dark yellow colour"
    ],
    correctIndex: 1,
    explanation: "Lipemia is the presence of excess lipids or fats which interfere with many chemical tests."
  },
  {
    id: "medical-laboratory-science-5",
    stack: "Cadre-specific",
    number: 5,
    prompt: "What is the effect of delayed centrifugation on a glucose specimen?",
    options: [
      "The glucose level will appear falsely elevated",
      "The glucose will be consumed by the cells, leading to a falsely low result",
      "The glucose will turn into protein",
      "There is no effect on glucose levels"
    ],
    correctIndex: 1,
    explanation: "Cells remain metabolically active and consume glucose if not separated from the plasma promptly."
  },
  {
    id: "medical-laboratory-science-6",
    stack: "Cadre-specific",
    number: 6,
    prompt: "Specific Gravity of urine is a measurement of:",
    options: [
      "The total volume of urine produced in a week",
      "The concentration of dissolved substances in the specimen",
      "The speed at which the urine was expelled",
      "The amount of bacteria present in the bladder"
    ],
    correctIndex: 1,
    explanation: "Specific gravity indicates the concentration of solutes in the urine."
  },
  {
    id: "medical-laboratory-science-7",
    stack: "Cadre-specific",
    number: 7,
    prompt: "Which preservative is often added to 24-hour urine containers for catecholamine testing?",
    options: [
      "Concentrated sugar solution",
      "Hydrochloric acid",
      "Domestic bleach",
      "Liquid paraffin"
    ],
    correctIndex: 1,
    explanation: "Acids like HCl are used to preserve certain chemical analytes in 24-hour pools."
  },
  {
    id: "medical-laboratory-science-8",
    stack: "Cadre-specific",
    number: 8,
    prompt: "The glucose test pad on a standard urine reagent strip is:",
    options: [
      "Reactive to all types of sugars",
      "Specific for glucose only",
      "Used to measure blood pressure",
      "Only accurate if the urine is boiling"
    ],
    correctIndex: 1,
    explanation: "Dipstick glucose pads use an enzymatic reaction specific to glucose."
  },
  {
    id: "medical-laboratory-science-9",
    stack: "Cadre-specific",
    number: 9,
    prompt: "Bence Jones Protein in urine is an important clinical marker for:",
    options: [
      "Diabetes mellitus",
      "Multiple Myeloma",
      "Viral Hepatitis",
      "Bone fractures"
    ],
    correctIndex: 1,
    explanation: "Bence Jones proteins are immunoglobulins excreted by patients with multiple myeloma."
  },
  {
    id: "medical-laboratory-science-10",
    stack: "Cadre-specific",
    number: 10,
    prompt: "A refractometer is used in the urinalysis department to measure:",
    options: [
      "The number of epithelial cells",
      "Specific gravity using only a drop of urine",
      "The amount of light produced by bacteria",
      "The refractive index of the scientist's glasses"
    ],
    correctIndex: 1,
    explanation: "Refractometers provide a quick, small-volume method for measuring urine concentration."
  },
  {
    id: "medical-laboratory-science-11",
    stack: "Cadre-specific",
    number: 11,
    prompt: "If a laboratory officer splashes blood in their eyes, the immediate first-aid action is:",
    options: [
      "Apply a 10% bleach solution to the eyes",
      "Report to the committee before taking action",
      "Rinse the eyes immediately with water",
      "Rub the eyes vigorously with a dry towel"
    ],
    correctIndex: 2,
    explanation: "Immediate rinsing with water is the standard protocol for ocular exposure."
  },
  {
    id: "medical-laboratory-science-12",
    stack: "Cadre-specific",
    number: 12,
    prompt: "The Material Safety Data Sheet provides:",
    options: [
      "Information on how to get a promotion to GL 16",
      "Essential safety information and manufacturer contact details for chemicals",
      "A list of all laboratory staff and their home addresses",
      "The daily menu for the hospital cafeteria"
    ],
    correctIndex: 1,
    explanation: "MSDS documents contain vital chemical safety data."
  },
  {
    id: "medical-laboratory-science-13",
    stack: "Cadre-specific",
    number: 13,
    prompt: "In leadership, Conflict Management primarily seeks to:",
    options: [
      "Punish staff who disagree with the senior management",
      "Resolve disagreements in ways that benefit the group or satisfy individuals",
      "Force 100% agreement on every topic",
      "Ensure the manager’s personal agenda is always followed"
    ],
    correctIndex: 1,
    explanation: "Conflict management resolves differences productively for the team."
  },
  {
    id: "medical-laboratory-science-14",
    stack: "Cadre-specific",
    number: 14,
    prompt: "What is the purpose of the RACE acronym in laboratory safety?",
    options: [
      "To encourage staff to run quickly during breaks",
      "To provide a sequence of actions during a fire",
      "To rank the speed of different automated analysers",
      "To track the ethnic diversity of the workforce"
    ],
    correctIndex: 1,
    explanation: "RACE is the standard protocol for fire emergencies."
  },
  {
    id: "medical-laboratory-science-15",
    stack: "Cadre-specific",
    number: 15,
    prompt: "Supportive Supervision is best described as:",
    options: [
      "Checking only the errors made by the staff",
      "Providing guidance, mentoring, and two-way communication to improve performance",
      "Paying staff to support the manager’s political campaign",
      "Watching staff via hidden cameras without their knowledge"
    ],
    correctIndex: 1,
    explanation: "Supportive supervision focuses on performance improvement through mentoring."
  },
  {
    id: "medical-laboratory-science-16",
    stack: "Cadre-specific",
    number: 16,
    prompt: "Traceability in the lab is:",
    options: [
      "The ability to trace the patient's phone calls",
      "The property of a result whereby it can be related to a reference through a documented chain",
      "Tracking the scientist’s distance walked during a shift",
      "Marking every test tube with a permanent marker"
    ],
    correctIndex: 1,
    explanation: "Traceability ensures results are linked to standards and verified processes."
  },
  {
    id: "medical-laboratory-science-17",
    stack: "Cadre-specific",
    number: 17,
    prompt: "Criterion-based Performance Appraisal measures:",
    options: [
      "How well the staff likes the manager",
      "Employee performance against specific, pre-set standards and qualifications",
      "The number of days a scientist was sick",
      "The scientist's ability to speak a foreign language"
    ],
    correctIndex: 1,
    explanation: "These appraisals use pre-set criteria to measure job performance objectively."
  },
  {
    id: "medical-laboratory-science-18",
    stack: "Cadre-specific",
    number: 18,
    prompt: "When a laboratory analyst is impartial, it means:",
    options: [
      "They only perform the easy parts of the test",
      "They are unbiased and do not allow conflicts of interest to influence results",
      "They work part-time in two different laboratories",
      "They only give results to patients they personally know"
    ],
    correctIndex: 1,
    explanation: "Impartiality is a core requirement for diagnostic integrity."
  },
  {
    id: "medical-laboratory-science-19",
    stack: "Cadre-specific",
    number: 19,
    prompt: "What is the primary clinical benefit of automated molecular diagnostics during public health crises?",
    options: [
      "They require no clean water or reagents",
      "They allow for rapid, high-throughput processing of thousands of samples",
      "They can be operated by patients at home",
      "They produce results that are always 100% negative"
    ],
    correctIndex: 1,
    explanation: "High-throughput systems are crucial for managing large sample volumes during crises."
  },
  {
    id: "medical-laboratory-science-20",
    stack: "Cadre-specific",
    number: 20,
    prompt: "Which leadership style is most associated with quality of care measures in healthcare settings?",
    options: [
      "Authoritarian/Punitive",
      "Laissez-faire",
      "Transformational/Clinical Leadership",
      "Purely administrative"
    ],
    correctIndex: 2,
    explanation: "Clinical leadership styles are positively correlated with quality outcomes."
  },
  {
    id: "medical-laboratory-science-21",
    stack: "Cadre-specific",
    number: 21,
    prompt: "In safety, Engineering Controls include:",
    options: [
      "Writing a new policy on handwashing",
      "Physical devices like biosafety cabinets and sharps containers",
      "Fining staff for being late",
      "Buying a new car for the laboratory director"
    ],
    correctIndex: 1,
    explanation: "Engineering controls are physical barriers or devices that isolate hazards."
  },
  {
    id: "medical-laboratory-science-22",
    stack: "Cadre-specific",
    number: 22,
    prompt: "Continuous Professional Development is mandatory for:",
    options: [
      "Only the junior interns",
      "Every Medical Laboratory Scientist for annual licensure",
      "Staff who have not yet attained a PhD",
      "Staff who want to become hospital Chief Security Officers"
    ],
    correctIndex: 1,
    explanation: "CPD is a requirement for maintaining current practice and licensure."
  },
  {
    id: "medical-laboratory-science-23",
    stack: "Cadre-specific",
    number: 23,
    prompt: "What is the role of a Laboratory Focal Person in the surveillance framework?",
    options: [
      "To take photos of all the scientists",
      "To coordinate lab activities and serve as a link between lab and surveillance units",
      "To focus the microscope for the junior staff",
      "To manage the hospital's central electricity focal point"
    ],
    correctIndex: 1,
    explanation: "The focal person ensures the integration of laboratory data into disease surveillance."
  },
  {
    id: "medical-laboratory-science-24",
    stack: "Cadre-specific",
    number: 24,
    prompt: "A Criterion-based Job Description is essential for supervisors to:",
    options: [
      "Justify hiring relatives",
      "Provide a clear basis for recruitment and performance evaluation",
      "Record the personal hobbies of the staff",
      "Avoid paying overtime"
    ],
    correctIndex: 1,
    explanation: "These descriptions set the standard for qualifications and measuring responsibilities."
  },
  {
    id: "medical-laboratory-science-25",
    stack: "Cadre-specific",
    number: 25,
    prompt: "When comparing instruments, Overall Imprecision is best described by:",
    options: [
      "The Mean",
      "The Standard Deviation or Coefficient of Variation",
      "The total cost of the analyser",
      "The colour of the analyser's display screen"
    ],
    correctIndex: 1,
    explanation: "Imprecision is quantified by statistics like SD and CV, showing the spread of data."
  }
];

const medicalOfficersQuestions = [
  {
    id: "medical-officers-1",
    stack: "Cadre-specific",
    number: 1,
    prompt: "A 65-year-old man presents with crushing retrosternal chest pain of 2 hours duration. ECG shows ST-segment elevation in leads II, III, and aVF. Which coronary artery is most likely occluded?",
    options: [
      "Left anterior descending artery",
      "Left circumflex artery",
      "Right coronary artery",
      "Left main coronary artery"
    ],
    correctIndex: 2,
    explanation: "Inferior wall myocardial infarction involving leads II, III, and aVF is most commonly caused by occlusion of the right coronary artery."
  },
  {
    id: "medical-officers-2",
    stack: "Cadre-specific",
    number: 2,
    prompt: "The most appropriate initial management of septic shock after recognition is:",
    options: [
      "Immediate broad-spectrum antibiotics and intravenous crystalloid resuscitation",
      "Vasopressor therapy before fluid administration",
      "Corticosteroids as first-line treatment",
      "Immediate blood transfusion"
    ],
    correctIndex: 0,
    explanation: "Early antibiotic administration and aggressive fluid resuscitation are the cornerstones of initial septic shock management."
  },
  {
    id: "medical-officers-3",
    stack: "Cadre-specific",
    number: 3,
    prompt: "A patient with chronic kidney disease develops hyperkalemia with ECG changes. The first drug to administer is:",
    options: [
      "Furosemide",
      "Sodium bicarbonate",
      "Insulin with glucose",
      "Intravenous calcium gluconate"
    ],
    correctIndex: 3,
    explanation: "Calcium gluconate stabilizes the cardiac membrane and is the immediate treatment for hyperkalemia with ECG changes."
  },
  {
    id: "medical-officers-4",
    stack: "Cadre-specific",
    number: 4,
    prompt: "Which of the following is the strongest modifiable risk factor for stroke?",
    options: [
      "Hyperlipidemia",
      "Hypertension",
      "Smoking",
      "Obesity"
    ],
    correctIndex: 1,
    explanation: "Hypertension remains the most important modifiable risk factor for both ischemic and hemorrhagic stroke."
  },
  {
    id: "medical-officers-5",
    stack: "Cadre-specific",
    number: 5,
    prompt: "A pregnant woman at 34 weeks gestation presents with hypertension, proteinuria, and severe headache. The most likely diagnosis is:",
    options: [
      "Chronic hypertension",
      "Gestational hypertension",
      "Severe preeclampsia",
      "Eclampsia"
    ],
    correctIndex: 2,
    explanation: "Severe hypertension with proteinuria and neurological symptoms before seizure onset is diagnostic of severe preeclampsia."
  },
  {
    id: "medical-officers-6",
    stack: "Cadre-specific",
    number: 6,
    prompt: "The most appropriate empirical treatment for bacterial meningitis in an adult is:",
    options: [
      "Oral ciprofloxacin",
      "Intravenous ceftriaxone plus vancomycin",
      "Metronidazole alone",
      "Amoxicillin-clavulanate"
    ],
    correctIndex: 1,
    explanation: "Third-generation cephalosporin plus vancomycin is recommended empiric therapy pending culture results."
  },
  {
    id: "medical-officers-7",
    stack: "Cadre-specific",
    number: 7,
    prompt: "A hospital experiences a sudden increase in surgical site infections. The first step in quality improvement is:",
    options: [
      "Dismiss the surgical team leader",
      "Purchase new surgical instruments",
      "Conduct root cause analysis",
      "Close the operating theatre"
    ],
    correctIndex: 2,
    explanation: "Root cause analysis identifies contributing system factors and guides corrective actions."
  },
  {
    id: "medical-officers-8",
    stack: "Cadre-specific",
    number: 8,
    prompt: "The most common cause of postpartum hemorrhage is:",
    options: [
      "Retained placenta",
      "Uterine rupture",
      "Genital tract trauma",
      "Uterine atony"
    ],
    correctIndex: 3,
    explanation: "Uterine atony accounts for approximately 70–80% of postpartum hemorrhage cases."
  },
  {
    id: "medical-officers-9",
    stack: "Cadre-specific",
    number: 9,
    prompt: "In advanced cardiac life support, the recommended energy level for biphasic defibrillation of ventricular fibrillation is:",
    options: [
      "120–200 Joules",
      "20 Joules",
      "50 Joules",
      "360 Joules"
    ],
    correctIndex: 0,
    explanation: "Initial biphasic defibrillation is typically delivered at 120–200 J depending on manufacturer recommendations."
  },
  {
    id: "medical-officers-10",
    stack: "Cadre-specific",
    number: 10,
    prompt: "A patient with atrial fibrillation is at increased risk of:",
    options: [
      "Pulmonary fibrosis",
      "Deep vein thrombosis only",
      "Ischemic stroke",
      "Pneumothorax"
    ],
    correctIndex: 2,
    explanation: "Thrombus formation in the left atrial appendage may embolize to cerebral vessels causing stroke."
  },
  {
    id: "medical-officers-11",
    stack: "Cadre-specific",
    number: 11,
    prompt: "The primary purpose of a hospital mortality review committee is to:",
    options: [
      "Punish clinicians involved in deaths",
      "Increase hospital revenue",
      "Determine legal liability only",
      "Improve quality of care through systematic review of deaths"
    ],
    correctIndex: 3,
    explanation: "Mortality reviews identify preventable factors and improve healthcare systems."
  },
  {
    id: "medical-officers-12",
    stack: "Cadre-specific",
    number: 12,
    prompt: "A patient with diabetic ketoacidosis should receive which treatment first?",
    options: [
      "Intravenous fluids",
      "Intravenous insulin immediately without fluids",
      "Oral hypoglycemic agents",
      "Sodium bicarbonate routinely"
    ],
    correctIndex: 0,
    explanation: "Volume resuscitation is the initial priority before insulin therapy."
  },
  {
    id: "medical-officers-13",
    stack: "Cadre-specific",
    number: 13,
    prompt: "The Glasgow Coma Scale score for a patient who opens eyes to pain, speaks incomprehensible sounds, and withdraws from pain is:",
    options: [
      "7",
      "8",
      "10",
      "12"
    ],
    correctIndex: 1,
    explanation: "Eye opening = 2, Verbal response = 2, Motor response = 4, total 8."
  },
  {
    id: "medical-officers-14",
    stack: "Cadre-specific",
    number: 14,
    prompt: "Which infection control measure is most effective in reducing healthcare-associated infections?",
    options: [
      "Air conditioning installation",
      "Use of disposable curtains",
      "Hand hygiene compliance",
      "Routine prophylactic antibiotics"
    ],
    correctIndex: 2,
    explanation: "Hand hygiene remains the single most effective intervention for preventing nosocomial infections."
  },
  {
    id: "medical-officers-15",
    stack: "Cadre-specific",
    number: 15,
    prompt: "A 58-year-old hypertensive patient develops sudden tearing chest pain radiating to the back. The most likely diagnosis is:",
    options: [
      "Acute pericarditis",
      "Pulmonary embolism",
      "Tension pneumothorax",
      "Acute aortic dissection"
    ],
    correctIndex: 3,
    explanation: "Sudden severe tearing chest pain radiating to the back is classic for acute aortic dissection."
  },
  {
    id: "medical-officers-16",
    stack: "Cadre-specific",
    number: 16,
    prompt: "A 72-year-old man with septic shock remains hypotensive after receiving 30 mL/kg crystalloid. His MAP is 55 mmHg. Which vasopressor should be initiated first?",
    options: [
      "Vasopressin",
      "Norepinephrine",
      "Dopamine",
      "Epinephrine"
    ],
    correctIndex: 1,
    explanation: "Norepinephrine is the first-line vasopressor in septic shock."
  },
  {
    id: "medical-officers-17",
    stack: "Cadre-specific",
    number: 17,
    prompt: "A patient with cirrhosis develops acute upper gastrointestinal bleeding from esophageal varices. In addition to endoscopic therapy, the most appropriate pharmacologic treatment is:",
    options: [
      "Terlipressin",
      "Omeprazole infusion alone",
      "Tranexamic acid",
      "Octreotide only after endoscopy"
    ],
    correctIndex: 0,
    explanation: "Terlipressin reduces portal venous pressure and improves survival in acute variceal hemorrhage."
  },
  {
    id: "medical-officers-18",
    stack: "Cadre-specific",
    number: 18,
    prompt: "A mechanically ventilated patient develops worsening hypoxemia despite FiO₂ of 100%. PaO₂/FiO₂ ratio is 85 mmHg. Which intervention has proven mortality benefit in severe ARDS?",
    options: [
      "Routine corticosteroids for all patients",
      "High-dose nitric oxide therapy",
      "Prone positioning for prolonged periods",
      "Recruitment maneuvers every hour"
    ],
    correctIndex: 2,
    explanation: "Prolonged prone ventilation significantly reduces mortality in severe ARDS."
  },
  {
    id: "medical-officers-19",
    stack: "Cadre-specific",
    number: 19,
    prompt: "A 45-year-old woman presents with fever, confusion, thrombocytopenia, microangiopathic hemolytic anemia, and acute kidney injury. The most likely diagnosis is:",
    options: [
      "Disseminated intravascular coagulation",
      "Thrombotic thrombocytopenic purpura",
      "Hemolytic uremic syndrome",
      "Antiphospholipid syndrome"
    ],
    correctIndex: 1,
    explanation: "The classic pentad includes fever, neurological symptoms, thrombocytopenia, hemolytic anemia, and renal dysfunction."
  },
  {
    id: "medical-officers-20",
    stack: "Cadre-specific",
    number: 20,
    prompt: "A hospital records a rise in catheter-associated bloodstream infections despite compliance with insertion bundles. The most appropriate next step is:",
    options: [
      "Replace all central venous catheters weekly",
      "Increase empirical antibiotic use",
      "Suspend ICU admissions",
      "Conduct process mapping and human factors analysis"
    ],
    correctIndex: 3,
    explanation: "Advanced quality improvement requires identifying latent system failures beyond apparent compliance metrics."
  },
  {
    id: "medical-officers-21",
    stack: "Cadre-specific",
    number: 21,
    prompt: "A patient with infective endocarditis develops acute pulmonary edema due to severe aortic regurgitation. The strongest indication for urgent surgery is:",
    options: [
      "Persistent fever for 48 hours",
      "Elevated CRP level",
      "Acute heart failure secondary to valvular dysfunction",
      "Positive blood culture"
    ],
    correctIndex: 2,
    explanation: "Heart failure due to valvular destruction is the most important indication for urgent surgical intervention."
  },
  {
    id: "medical-officers-22",
    stack: "Cadre-specific",
    number: 22,
    prompt: "A patient with chronic atrial fibrillation develops sudden abdominal pain disproportionate to physical findings. Which diagnosis should be suspected first?",
    options: [
      "Acute pancreatitis",
      "Perforated peptic ulcer",
      "Acute mesenteric ischemia",
      "Diverticulitis"
    ],
    correctIndex: 2,
    explanation: "Embolic occlusion of mesenteric vessels is a classic complication of atrial fibrillation."
  },
  {
    id: "medical-officers-23",
    stack: "Cadre-specific",
    number: 23,
    prompt: "The most sensitive biomarker for early detection of myocardial injury is:",
    options: [
      "CK-MB",
      "LDH",
      "Myoglobin",
      "High-sensitivity cardiac troponin"
    ],
    correctIndex: 3,
    explanation: "High-sensitivity troponin detects myocardial injury earlier and with greater accuracy than older biomarkers."
  },
  {
    id: "medical-officers-24",
    stack: "Cadre-specific",
    number: 24,
    prompt: "A postoperative patient develops hyponatremia with confusion and seizures. The most appropriate immediate treatment is:",
    options: [
      "Fluid restriction alone",
      "Hypertonic saline",
      "Oral sodium tablets",
      "Furosemide infusion"
    ],
    correctIndex: 1,
    explanation: "Severe symptomatic hyponatremia with seizures requires controlled correction using hypertonic saline."
  },
  {
    id: "medical-officers-25",
    stack: "Cadre-specific",
    number: 25,
    prompt: "A 60-year-old diabetic develops sudden unilateral ophthalmoplegia with ptosis. The pupil is spared. Which cranial nerve is most likely affected?",
    options: [
      "Oculomotor nerve ischemic palsy",
      "Trochlear nerve palsy",
      "Abducens nerve palsy",
      "Optic nerve neuropathy"
    ],
    correctIndex: 0,
    explanation: "Diabetic microvascular ischemia commonly causes pupil-sparing third nerve palsy."
  }
];

const financeAndAccountsQuestions = [
  {
    id: "finance-and-accounts-1",
    stack: "Cadre-specific",
    number: 1,
    prompt: "A ministry's Vote Book shows sufficient provision, but review reveals that several commitments have not yet been recorded. What should the Director of Finance do?",
    options: [
      "Ensure all outstanding commitments are posted before authorizing further expenditure",
      "Approve expenditure based on available cash balance",
      "Use previous year's expenditure pattern as a guide",
      "Await external audit confirmation"
    ],
    correctIndex: 0,
    explanation: "Budget availability must reflect actual commitments, not merely recorded expenditures."
  },
  {
    id: "finance-and-accounts-2",
    stack: "Cadre-specific",
    number: 2,
    prompt: "A Board of Enquiry establishes that a loss of funds resulted from collusion between two officers. What is the most appropriate recommendation?",
    options: [
      "Recover the loss from the most junior officer only",
      "Issue administrative warnings and close the matter",
      "Transfer both officers pending retirement",
      "Pursue recovery and disciplinary action against all responsible parties"
    ],
    correctIndex: 3,
    explanation: "Responsibility should be assigned according to involvement and applicable regulations."
  },
  {
    id: "finance-and-accounts-3",
    stack: "Cadre-specific",
    number: 3,
    prompt: "During review of a procurement file, you discover that bid evaluation criteria were altered after bid opening. What is the strongest concern?",
    options: [
      "The contract may cost more than expected",
      "The procurement timetable may be delayed",
      "The integrity and fairness of the procurement process have been compromised",
      "The evaluation committee may require additional members"
    ],
    correctIndex: 2,
    explanation: "Changing evaluation criteria after bid opening undermines transparency and fairness."
  },
  {
    id: "finance-and-accounts-4",
    stack: "Cadre-specific",
    number: 4,
    prompt: "An Accounting Officer receives a request to write off an outstanding advance because the officer involved has been transferred. What should be done?",
    options: [
      "Approve the write-off because recovery is difficult",
      "Continue recovery efforts through appropriate administrative procedures",
      "Transfer the amount to overhead expenditure",
      "Charge the amount against pension contributions"
    ],
    correctIndex: 1,
    explanation: "Transfer of an officer does not extinguish responsibility for retiring or repaying advances."
  },
  {
    id: "finance-and-accounts-5",
    stack: "Cadre-specific",
    number: 5,
    prompt: "A ministry repeatedly incurs expenditure before obtaining required approvals. What is the most significant risk?",
    options: [
      "Breakdown of financial control and accountability mechanisms",
      "Delayed procurement planning",
      "Reduced staff morale",
      "Increased audit staffing requirements"
    ],
    correctIndex: 0,
    explanation: "Prior approval is a core control requirement in public financial management."
  },
  {
    id: "finance-and-accounts-6",
    stack: "Cadre-specific",
    number: 6,
    prompt: "A contractor argues that because emergency circumstances existed, procurement procedures should be ignored completely. What is the best response?",
    options: [
      "Emergency situations automatically suspend procurement laws",
      "Verbal authorization is sufficient in emergencies",
      "Procurement requirements apply only to capital projects",
      "Emergency procurement must still comply with lawful procedures and documentation requirements"
    ],
    correctIndex: 3,
    explanation: "Emergency procurement provisions exist, but they do not eliminate accountability requirements."
  },
  {
    id: "finance-and-accounts-7",
    stack: "Cadre-specific",
    number: 7,
    prompt: "A payroll audit identifies several employees whose records lack proper appointment documentation. What should management do first?",
    options: [
      "Remove all affected staff from payroll immediately",
      "Verify employment status and supporting records before further action",
      "Convert the salaries to advances",
      "Request budget augmentation"
    ],
    correctIndex: 1,
    explanation: "Verification should precede corrective action to avoid wrongful payroll decisions."
  },
  {
    id: "finance-and-accounts-8",
    stack: "Cadre-specific",
    number: 8,
    prompt: "A Director is reviewing year-end financial statements prepared under IPSAS. Which issue requires the highest level of attention?",
    options: [
      "Minor formatting inconsistencies",
      "Differences in report font styles",
      "Material omissions that could affect users' understanding of financial position",
      "Departmental preferences regarding presentation order"
    ],
    correctIndex: 2,
    explanation: "Material information directly affects the reliability and usefulness of financial reports."
  },
  {
    id: "finance-and-accounts-9",
    stack: "Cadre-specific",
    number: 9,
    prompt: "Store verification reveals excess stock compared to store records. What should management conclude initially?",
    options: [
      "A control weakness exists that requires investigation and reconciliation",
      "Excess stock should be distributed immediately",
      "The store officer has performed exceptionally",
      "The records should be ignored"
    ],
    correctIndex: 0,
    explanation: "Both shortages and surpluses may indicate record-keeping or control deficiencies."
  },
  {
    id: "finance-and-accounts-10",
    stack: "Cadre-specific",
    number: 10,
    prompt: "A Director receives instructions from a senior stakeholder to bypass the Tenders Board because a project is considered urgent. What is the most appropriate response?",
    options: [
      "Comply if the stakeholder provides written authorization",
      "Proceed if the contractor agrees to accelerated delivery",
      "Seek retrospective approval after contract award",
      "Advise that procurement approvals must follow prescribed authority levels"
    ],
    correctIndex: 3,
    explanation: "Urgency does not eliminate the requirement for lawful approval processes."
  },
  {
    id: "finance-and-accounts-11",
    stack: "Cadre-specific",
    number: 11,
    prompt: "Which indicator most strongly suggests effective budgetary control?",
    options: [
      "Increase in annual appropriations",
      "Reduction in procurement activities",
      "Expenditure remaining within approved limits while achieving planned objectives",
      "Growth in administrative overhead costs"
    ],
    correctIndex: 2,
    explanation: "Budgetary control links financial discipline with achievement of approved objectives."
  },
  {
    id: "finance-and-accounts-12",
    stack: "Cadre-specific",
    number: 12,
    prompt: "A ministry delays remittance of VAT deductions because of temporary cash flow challenges. What should management recognize?",
    options: [
      "Delayed remittance is acceptable if eventually paid",
      "Statutory deductions must be remitted in accordance with legal requirements",
      "VAT obligations may be converted into budget commitments",
      "Internal audit approval can substitute for remittance"
    ],
    correctIndex: 1,
    explanation: "Statutory deductions are not discretionary and must be remitted promptly."
  },
  {
    id: "finance-and-accounts-13",
    stack: "Cadre-specific",
    number: 13,
    prompt: "A self-accounting unit requests additional authority to manage its own financial operations. Which factor should carry the greatest weight?",
    options: [
      "Strength and reliability of its internal control environment",
      "Physical size of the department",
      "Number of contractors engaged annually",
      "Length of time since establishment"
    ],
    correctIndex: 0,
    explanation: "Self-accounting status depends heavily on financial management capacity and controls."
  },
  {
    id: "finance-and-accounts-14",
    stack: "Cadre-specific",
    number: 14,
    prompt: "A procurement review finds evidence of contract splitting across multiple projects. Which conclusion is most appropriate?",
    options: [
      "The projects were managed efficiently",
      "Budget implementation improved",
      "Procurement lead times were reduced",
      "There may have been deliberate avoidance of approval thresholds"
    ],
    correctIndex: 3,
    explanation: "Contract splitting is a recognized procurement offence designed to evade approval controls."
  },
  {
    id: "finance-and-accounts-15",
    stack: "Cadre-specific",
    number: 15,
    prompt: "A Director seeks to improve organizational accountability across finance operations. Which initiative is likely to produce the greatest sustainable benefit?",
    options: [
      "Increasing the number of approval signatures on every voucher",
      "Centralizing all operational decisions at headquarters",
      "Strengthening internal controls, oversight, reporting, and compliance culture",
      "Expanding procurement committee membership"
    ],
    correctIndex: 2,
    explanation: "Long-term accountability depends on effective systems, oversight, and organizational culture."
  },
  {
    id: "finance-and-accounts-16",
    stack: "Cadre-specific",
    number: 16,
    prompt: "During review of monthly accounts, a Director notices several journal entries posted without adequate supporting documentation. What is the most appropriate action?",
    options: [
      "Accept the entries because they were posted by experienced officers",
      "Reverse all entries immediately regardless of materiality",
      "Wait until external auditors review the transactions",
      "Require supporting evidence and verify the legitimacy of each adjustment before acceptance"
    ],
    correctIndex: 3,
    explanation: "Journal adjustments must be properly supported and authorized to maintain the integrity of government accounts."
  },
  {
    id: "finance-and-accounts-17",
    stack: "Cadre-specific",
    number: 17,
    prompt: "A ministry consistently records outstanding reconciling items in its bank reconciliation statements for several months. What should concern management most?",
    options: [
      "The ministry may be holding excess cash balances",
      "Possible control weaknesses, errors, or irregular transactions requiring investigation",
      "The accounting software may require replacement",
      "Revenue collection performance may improve"
    ],
    correctIndex: 1,
    explanation: "Long-outstanding reconciling items may indicate weaknesses requiring prompt investigation."
  },
  {
    id: "finance-and-accounts-18",
    stack: "Cadre-specific",
    number: 18,
    prompt: "Which expenditure is most appropriately classified as capital expenditure?",
    options: [
      "Construction of a new government office complex",
      "Payment of monthly electricity bills",
      "Purchase of office stationery",
      "Payment of routine cleaning services"
    ],
    correctIndex: 0,
    explanation: "Capital expenditure relates to acquisition or creation of assets with long-term benefits."
  },
  {
    id: "finance-and-accounts-19",
    stack: "Cadre-specific",
    number: 19,
    prompt: "A Director discovers that a department has charged routine maintenance costs to a capital vote to avoid exhausting recurrent provisions. What is the most appropriate response?",
    options: [
      "Allow the classification because the expenditure supports government assets",
      "Reclassify only if auditors raise objections",
      "Correct the classification and strengthen budgetary compliance controls",
      "Transfer the expenditure to a suspense account"
    ],
    correctIndex: 2,
    explanation: "Expenditure must be classified according to its true nature and approved budget structure."
  },
  {
    id: "finance-and-accounts-20",
    stack: "Cadre-specific",
    number: 20,
    prompt: "A procurement bidder formally challenges the outcome of a tender process, alleging procedural irregularities. What should management do?",
    options: [
      "Ignore the complaint if the contract has already been awarded",
      "Refer the matter to the contractor for negotiation",
      "Cancel the procurement automatically",
      "Review the complaint through the prescribed procurement review mechanism"
    ],
    correctIndex: 3,
    explanation: "Procurement complaints should be handled through established review and redress procedures."
  },
  {
    id: "finance-and-accounts-21",
    stack: "Cadre-specific",
    number: 21,
    prompt: "The Consolidated Revenue Fund primarily serves as:",
    options: [
      "A principal account into which federally collectible revenues are paid except as otherwise provided by law",
      "A reserve fund for procurement emergencies",
      "A project implementation account",
      "A contractor guarantee fund"
    ],
    correctIndex: 0,
    explanation: "The Consolidated Revenue Fund is a key constitutional public finance mechanism."
  },
  {
    id: "finance-and-accounts-22",
    stack: "Cadre-specific",
    number: 22,
    prompt: "A pension audit reveals that deductions were made from employees' salaries but not remitted to the Pension Fund Administrators. What should management prioritize?",
    options: [
      "Increasing future pension deductions",
      "Immediate reconciliation, remittance, and investigation of the failure",
      "Deferring remittance until the next budget cycle",
      "Treating the amounts as temporary advances"
    ],
    correctIndex: 1,
    explanation: "Pension deductions belong to employees and must be promptly remitted."
  },
  {
    id: "finance-and-accounts-23",
    stack: "Cadre-specific",
    number: 23,
    prompt: "A ministry records significant year-end spending spikes that were not evident during earlier quarters. What is the strongest management concern?",
    options: [
      "Improved procurement efficiency",
      "Increased internally generated revenue",
      "Potential weaknesses in budget planning, commitment control, or expenditure management",
      "Excessive revenue remittances"
    ],
    correctIndex: 2,
    explanation: "Year-end spending surges often indicate weaknesses in expenditure planning and control."
  },
  {
    id: "finance-and-accounts-24",
    stack: "Cadre-specific",
    number: 24,
    prompt: "A Director is reviewing a request to waive procurement requirements because funding for the project came from a development partner. Which advice is most appropriate?",
    options: [
      "Procurement laws apply only to treasury-funded projects",
      "Donor-funded projects are automatically exempt",
      "Exemption should be granted if implementation is urgent",
      "Applicable procurement rules and funding agreements should be complied with before any waiver is considered"
    ],
    correctIndex: 3,
    explanation: "Funding source alone does not automatically remove procurement obligations."
  },
  {
    id: "finance-and-accounts-25",
    stack: "Cadre-specific",
    number: 25,
    prompt: "An Accounting Officer wants to strengthen financial governance across multiple departments. Which approach is most likely to deliver sustainable improvement?",
    options: [
      "Combining strong internal controls, management oversight, staff accountability, and regular compliance monitoring",
      "Increasing the number of approval memos issued",
      "Centralizing all accounting records in one office",
      "Expanding the size of procurement committees"
    ],
    correctIndex: 0,
    explanation: "Good financial governance depends on integrated controls, oversight, accountability, and monitoring."
  }
];

const EXAM_QUESTION_BANK = {
  "education-officers": [
    ...psrQuestions,
    ...frQuestions,
    ...currentAffairsQuestions,
    ...educationOfficersQuestions
  ],
  "medical-laboratory-science": [
    ...psrQuestions,
    ...frQuestions,
    ...currentAffairsQuestions,
    ...medicalLaboratoryScienceQuestions
  ],
  "medical-officers": [
    ...psrQuestions,
    ...frQuestions,
    ...currentAffairsQuestions,
    ...medicalOfficersQuestions
  ],
  "finance-and-accounts": [
    ...psrQuestions,
    ...frQuestions,
    ...currentAffairsQuestions,
    ...financeAndAccountsQuestions
  ]
};

function countStacks(questions) {
  return questions.reduce(
    (acc, question) => {
      if (!Object.prototype.hasOwnProperty.call(acc, question.stack)) {
        throw new Error(`Invalid stack "${question.stack}" found.`);
      }

      acc[question.stack] += 1;
      return acc;
    },
    {
      PSR: 0,
      FR: 0,
      "Current Affairs": 0,
      "Cadre-specific": 0
    }
  );
}

function validateTrackStructure(trackId, questions) {
  const counts = countStacks(questions);

  const isValid =
    counts.PSR === 25 &&
    counts.FR === 25 &&
    counts["Current Affairs"] === 25 &&
    counts["Cadre-specific"] === 25 &&
    questions.length === 100;

  if (!isValid) {
    throw new Error(
      `Track "${trackId}" failed validation. ` +
      `Expected PSR=25, FR=25, Current Affairs=25, Cadre-specific=25, Total=100. ` +
      `Got PSR=${counts.PSR}, FR=${counts.FR}, Current Affairs=${counts["Current Affairs"]}, ` +
      `Cadre-specific=${counts["Cadre-specific"]}, Total=${questions.length}.`
    );
  }
}

function validateAllTracks() {
  Object.entries(EXAM_QUESTION_BANK).forEach(([trackId, questions]) => {
    validateTrackStructure(trackId, questions);
  });
}

function cloneQuestion(question) {
  return {
    ...question,
    options: [...question.options]
  };
}

function getExamQuestionsForTrack(trackId) {
  const questions = EXAM_QUESTION_BANK[trackId];

  if (!questions) {
    throw new Error(`Unknown track "${trackId}".`);
  }

  validateTrackStructure(trackId, questions);
  return questions.map(cloneQuestion);
}

validateAllTracks();

window.EXAM_QUESTION_BANK = EXAM_QUESTION_BANK;
window.getExamQuestionsForTrack = getExamQuestionsForTrack;
window.validateTrackStructure = validateTrackStructure;
window.validateAllTracks = validateAllTracks;