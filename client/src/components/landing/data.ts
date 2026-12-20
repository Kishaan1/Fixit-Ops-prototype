export const REPAIR_LIFECYCLE = [
  { key: 'NEW_REQUEST', label: 'New Request', tone: 'blue' },
  { key: 'DEVICE_RECEIVED', label: 'Device Received', tone: 'blue' },
  { key: 'AI_DIAGNOSIS_COMPLETED', label: 'AI Diagnosis Completed', tone: 'blue' },
  { key: 'AWAITING_INSPECTION', label: 'Awaiting Technician Inspection', tone: 'amber' },
  { key: 'ESTIMATE_PREPARED', label: 'Estimate Prepared', tone: 'amber' },
  { key: 'AWAITING_OWNER_APPROVAL', label: 'Awaiting Owner Approval', tone: 'amber' },
  { key: 'AWAITING_CUSTOMER_APPROVAL', label: 'Awaiting Customer Approval', tone: 'amber' },
  { key: 'PARTS_ORDERED', label: 'Parts Ordered', tone: 'blue' },
  { key: 'REPAIR_IN_PROGRESS', label: 'Repair In Progress', tone: 'blue' },
  { key: 'QUALITY_CHECK', label: 'Testing & Quality Check', tone: 'blue' },
  { key: 'COMPLETED', label: 'Repair Completed', tone: 'green' },
  { key: 'READY_FOR_PICKUP', label: 'Ready for Pickup', tone: 'green' },
  { key: 'DELIVERED', label: 'Delivered', tone: 'green' },
  { key: 'CANCELLED', label: 'Cancelled', tone: 'red' },
] as const

export const PROBLEM_CARDS = [
  {
    title: 'Scattered Repair Records',
    description:
      'Customer details and repair information are difficult to manage when everything is handled manually.',
    tag: 'Manual intake',
  },
  {
    title: 'Unclear Job Progress',
    description:
      'Owners struggle to understand which repairs are waiting, ongoing or ready for pickup.',
    tag: 'No status clarity',
  },
  {
    title: 'Inventory Confusion',
    description:
      'Tracking spare parts, purchase costs and stock availability manually consumes time.',
    tag: 'Stock blindspots',
  },
  {
    title: 'Limited Business Visibility',
    description:
      'Without proper records, tracking revenue, expenses and technician performance becomes difficult.',
    tag: 'Unclear margins',
  },
] as const

export const ECOSYSTEM_MODULES = [
  'Customer Management',
  'Device Registration',
  'Repair Management',
  'AI-Assisted Diagnostics',
  'Technician Management',
  'Spare Parts Inventory',
  'Payments and Quotations',
  'QR Service Reports',
  'Business Analytics',
] as const

export const OWNER_CAPABILITIES = [
  'Business dashboard',
  'All repair jobs',
  'Customer records',
  'Technician accounts',
  'Inventory',
  'Expenses',
  'Analytics',
  'QR reports',
  'Settings',
  'Password management',
] as const

export const TECHNICIAN_CAPABILITIES = [
  'Assigned repair jobs',
  'Customer intake',
  'Device photos',
  'AI-assisted diagnostics',
  'Fault confirmation',
  'Parts used',
  'Payment recording',
  'Repair status updates',
  'Service report publishing',
  'Personal repair history',
] as const

export const HOW_IT_WORKS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Customer Intake',
    description: 'Register the customer and their device.',
    previewTitle: 'Intake Wizard',
    previewDetail: 'Phone lookup + customer profile + device category, brand & model.',
  },
  {
    step: 'STEP 02',
    title: 'Device Inspection',
    description: 'Record the complaint, upload photos and perform diagnostics.',
    previewTitle: 'Inspection & AI',
    previewDetail: 'Photo upload, AI suggestion or offline checklist, and bench confirmation.',
  },
  {
    step: 'STEP 03',
    title: 'Estimate and Approval',
    description: 'Prepare the quotation and obtain required approvals.',
    previewTitle: 'Quote Builder',
    previewDetail: 'Parts + labour breakdown with owner threshold and customer approval.',
  },
  {
    step: 'STEP 04',
    title: 'Repair and Tracking',
    description: 'Allocate the job, manage spare parts, update progress and record payments.',
    previewTitle: 'Bench & Payments',
    previewDetail: 'Stock deduction on parts used, status transitions, and partial/full payments.',
  },
  {
    step: 'STEP 05',
    title: 'Quality Check and Delivery',
    description: 'Complete quality checks, publish the service report and deliver the device.',
    previewTitle: 'QR Service Report',
    previewDetail: 'Private tokenized QR report published with customer feedback option.',
  },
] as const

export const COMPARISON_ROWS = [
  {
    dimension: 'Customer records',
    manual: 'Paper registers or scattered chat notes; hard to look up returning customers.',
    fixit: 'Centralized customer directory with instant phone lookup and device history.',
  },
  {
    dimension: 'Repair tracking',
    manual: 'Verbal updates and sticky notes; unclear which jobs are waiting or ready.',
    fixit: '14-stage validated repair lifecycle from New Request to Delivered.',
  },
  {
    dimension: 'Technician coordination',
    manual: 'Shared logins or informal handoffs with no clear job ownership.',
    fixit: 'Separate Owner and Technician portals with role-scoped access and audit logs.',
  },
  {
    dimension: 'Diagnostics',
    manual: 'Ad-hoc notes with inconsistent bench inspection checklists.',
    fixit: 'Photo-based AI suggestions (when configured) plus structured offline checklist fallback.',
  },
  {
    dimension: 'Spare parts',
    manual: 'Manual stock counts and forgotten part deductions after repairs.',
    fixit: 'SKU catalogue with purchase/selling prices, low-stock alerts, and repair deductions.',
  },
  {
    dimension: 'Payment records',
    manual: 'Handwritten receipts and unclear pending balances across partial payments.',
    fixit: 'Quotation totals linked directly to recorded payments and remaining balance.',
  },
  {
    dimension: 'Profit analysis',
    manual: 'Guesswork at month-end without separating parts cost, expenses, and incentives.',
    fixit: 'Monthly analytics calculating Revenue − Parts Cost − Expenses − Technician Incentives.',
  },
  {
    dimension: 'Service reports',
    manual: 'Plain paper slips or unformatted messages.',
    fixit: 'Tokenized QR customer service reports that exclude internal costs and private notes.',
  },
] as const

export const FAQ_ITEMS = [
  {
    q: 'What is FIXIT OPS?',
    a: 'FIXIT OPS is a repair-shop management platform designed for small service businesses. It brings customer intake, device tracking, AI-assisted diagnostics, spare parts inventory, payments, analytics, and QR customer service reports into one workspace.',
  },
  {
    q: 'Who can use FIXIT OPS?',
    a: 'FIXIT OPS is built for mobile and electronics repair shop owners and their technicians, with dedicated portals for each role, plus private QR service report pages for customers.',
  },
  {
    q: 'Can multiple technicians use the application?',
    a: 'Yes. The shop owner can create and manage technician accounts from the Owner Portal. Each technician signs in with their own User ID or email and sees their assigned repairs and personal performance.',
  },
  {
    q: 'How does repair tracking work?',
    a: 'Every repair receives a structured code (such as FIX-2026-0001) and progresses through a 14-status lifecycle from New Request and Device Received through inspection, quotation, repair, quality check, Ready for Pickup, and Delivered.',
  },
  {
    q: 'What is AI-assisted diagnosis?',
    a: 'When Google Gemini is configured, technicians can upload a device photo for visual identification and receive fault suggestions based on the complaint and photo.',
  },
  {
    q: 'Does AI automatically approve repair decisions?',
    a: 'No. AI output is always labelled as a suggestion. A technician must confirm the fault on the bench before it affects quotations, spare parts, or customer payments.',
  },
  {
    q: 'Can I manage spare parts?',
    a: 'Yes. You can maintain a spare parts catalogue with SKUs, supplier details, purchase price, selling price, current stock, and low-stock alerts. Parts consumed during a repair deduct from stock automatically.',
  },
  {
    q: 'How are repair quotations created?',
    a: 'Quotations combine parts consumed and labour charges, support owner approval thresholds when required, and track customer approval before repair completion and payment.',
  },
  {
    q: 'How do QR service reports work?',
    a: 'Once a repair reaches an eligible status, a private tokenized report link (/r/<token>) and QR code can be published. Customers scan the QR code to view their repair details and submit one-time star-rating feedback.',
  },
  {
    q: 'Can customers see internal business information?',
    a: 'No. Customer-facing QR service reports strictly exclude internal purchase costs, shop profit calculations, and private internal notes.',
  },
  {
    q: 'How is business profit calculated?',
    a: 'Monthly profit in FIXIT OPS is calculated as: Revenue − Parts Cost − Expenses − Technician Incentives.',
  },
  {
    q: 'Does FIXIT OPS support Android installation?',
    a: 'Yes. FIXIT OPS includes an installable Android APK shell that connects to the deployed server so staff can use the Owner and Technician portals from Android devices.',
  },
  {
    q: 'How is business data organized?',
    a: 'FIXIT OPS uses a Google Spreadsheet-backed storage architecture with centralized master tabs (Customers, Devices, Spare Parts, Technicians) and automatic monthly tabs for repairs, parts, payments, and activity, plus backup support.',
  },
  {
    q: 'What happens when AI is not configured?',
    a: 'When no Gemini API key is configured or the AI provider is unavailable, FIXIT OPS falls back to a clearly labelled offline diagnostic checklist and manual entry — it never fabricates an AI result.',
  },
] as const
