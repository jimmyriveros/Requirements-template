export const en = {
  appName: 'Requirements Studio',
  tagline: 'Requirements documentation',

  theme: { toggle: 'Toggle theme' },

  nav: {
    signedInAs: 'Signed in as',
    signOut: 'Sign out',
  },

  common: {
    loading: 'Loading…',
    loadingRequirements: 'Loading requirements…',
    loadingRequirement: 'Loading requirement…',
  },

  setup: {
    title: 'Connect Supabase to get started',
    subtitle:
      'This app uses Supabase to store requirements, authentication and files. It is free and takes about 3 minutes.',
    step1Title: 'Create a Supabase project',
    step1a: 'Go to',
    step1b: ', create a free project and wait for it to finish provisioning.',
    step2Title: 'Run the SQL schema',
    step2a: 'In Supabase open',
    step2b: ', paste the contents of',
    step2c: '(included in this project) and click',
    step3Title: 'Copy your credentials',
    step3a: 'In',
    step3b: 'copy the',
    step3c: 'and the',
    step3d: 'key, and paste them into the',
    step3e: 'file:',
    step4Title: 'Restart the server',
    step4a: 'Stop and re-run',
    step4b: '. This screen will disappear and you will see the login.',
    footer:
      'Prefer that I set it up? Send me the Project URL and anon key and I’ll wire it up.',
  },

  auth: {
    signInTitle: 'Sign in',
    signUpTitle: 'Create your account',
    signInSubtitle: 'Sign in to manage your requirements.',
    signUpSubtitle: 'Start documenting requirements in minutes.',
    email: 'Email',
    emailPlaceholder: 'you@company.com',
    password: 'Password',
    passwordPlaceholder: 'At least 6 characters',
    signInCta: 'Sign in',
    signUpCta: 'Sign up',
    noAccount: "Don't have an account?",
    signUpLink: 'Sign up',
    hasAccount: 'Already have an account?',
    signInLink: 'Sign in',
    checkEmailTitle: 'Check your email',
    checkEmailBody:
      'We sent a confirmation link to {{email}}. Confirm it and then sign in.',
    backToSignIn: 'Back to sign in',
    errInvalidCredentials: 'Incorrect email or password.',
    errAlreadyRegistered: 'That email is already registered. Sign in.',
    errShortPassword: 'Password must be at least 6 characters.',
  },

  list: {
    title: 'Requirements',
    subtitle: 'Your documented and in-progress requirements.',
    addNew: 'Add new',
    loadError: 'Could not load the requirements.',
    unknownError: 'Unknown error',
    noDescription: 'No description yet.',
    createdOn: 'Created on {{date}}',
    emptyTitle: 'No requirements yet',
    emptyBody:
      'Create your first requirement: give it a title, describe what you want, answer the base questions and attach your mockups or documents.',
    emptyCta: 'Create the first one',
  },

  form: {
    back: 'Back to requirements',
    title: 'New requirement',
    subtitle:
      'Give it a title, describe what you want and answer the base questions. The more you complete, the less the analyst will need to ask you later.',
    missingRequired:
      'Some required fields are missing (marked with *). Check above.',
    essentialTitle: 'The essentials',
    essentialDesc: 'The title and a free description of what you want to build.',
    titleLabel: 'Requirement title',
    titlePlaceholder: 'e.g. Promotions module for the merchant portal',
    descLabel: 'Describe what you want',
    descHelp:
      'Tell it in your own words, as you would explain it to a teammate. Don’t worry about format.',
    descPlaceholder:
      'I want a module where the merchant can create promotions step by step…',
    filesTitle: 'Files and mockups',
    filesDesc:
      'Upload the navigable mockup folder, a .zip, PDF or documents with base documentation.',
    filesReady: '{{count}} file(s) ready to upload',
    saveDraft: 'Save draft',
    saveReady: 'Save and mark ready',
  },

  detail: {
    back: 'Back to requirements',
    notFound: 'Requirement not found.',
    createdOn: 'Created on {{date}}',
    delete: 'Delete',
    confirmDelete:
      'Delete this requirement and its files? This action cannot be undone.',
    phase2Label: 'Next step (Phase 2):',
    phase2Body:
      'the analyst agent will read this information and your mockups, and ask you the remaining questions to complete the documentation. That capability is connected in the next phase.',
    description: 'Description',
    noDescription: 'No description.',
    files: 'Files',
    noFiles: 'No files attached.',
    baseAnswers: 'Base answers',
    noAnswers: 'No base questions answered yet.',
    open: 'Open',
    download: 'Download',
    openMockup: 'Open mockup',
    showFiles: 'Show files',
    hideFiles: 'Hide',
    mockupMeta: 'Navigable mockup · {{count}} file(s) · {{size}}',
  },

  status: {
    draft: 'Draft',
    ready: 'Ready for analysis',
    in_analysis: 'In analysis',
    documented: 'Documented',
  },

  fileKind: {
    mockup: 'Mockup',
    zip: 'ZIP',
    pdf: 'PDF',
    doc: 'Document',
    other: 'File',
  },

  filePicker: {
    dropHint: 'Drag files here or use the buttons',
    dropSub: 'Navigable mockup folder, .zip, .pdf, .doc, .md…',
    uploadFiles: 'Upload files',
    uploadFolder: 'Upload mockup folder',
    mockupMeta: 'Mockup · {{count}} file(s) · {{size}}',
    removeFolder: 'Remove folder',
    removeFile: 'Remove file',
  },

  question: {
    select: 'Select…',
    required: 'This field is required.',
  },

  categories: {
    context: {
      title: 'Context and goal',
      desc: 'The “why”. What problem we solve and what we want to achieve.',
    },
    users: {
      title: 'Users and roles',
      desc: 'The “who”. Profiles that use it and what each one can do.',
    },
    scope: {
      title: 'Scope',
      desc: 'The boundaries. What is and isn’t included, to avoid misunderstandings.',
    },
    flow: {
      title: 'How it works and flow',
      desc: 'The “how”. Step by step, actions, inputs and outputs.',
    },
    data: {
      title: 'Data and business rules',
      desc: 'What information it handles and what rules govern its behavior.',
    },
    dependencies: {
      title: 'Integrations and dependencies',
      desc: 'What it depends on and what it connects to in order to work.',
    },
    nfr: {
      title: 'Non-functional requirements',
      desc: 'How it should behave: performance, security, devices, language.',
    },
    acceptance: {
      title: 'Acceptance criteria and quality',
      desc: 'When it is considered “done and correct”. Reference for QA.',
    },
    planning: {
      title: 'Prioritization and assumptions',
      desc: 'Priority, timing and the open questions that remain.',
    },
  },

  questions: {
    problem: {
      label: 'What problem does it solve or what need does it cover?',
      help: 'Describe the pain or opportunity that motivates this requirement.',
      placeholder:
        'e.g. merchants have no way to see which products sell together, so they can’t create effective promotions…',
    },
    objective: {
      label: 'What is the main goal?',
      help: 'In one sentence: what this feature must achieve.',
      placeholder:
        'e.g. let the merchant create and monitor promotions based on real sales data.',
    },
    value: {
      label: 'What value does it add and why is it important now?',
      help: 'Impact on the business or the user. Justify the priority.',
    },
    success_metric: {
      label: 'How will we know it was successful?',
      help: 'Observable metrics or outcomes (adoption, time saved, sales, etc.).',
    },
    target_users: {
      label: 'Who will use this feature?',
      help: 'Roles or profiles (e.g. admin, merchant owner, cashier, end customer).',
      placeholder: 'e.g. merchant owner and store manager.',
    },
    user_story: {
      label: 'Main user story',
      help: 'Format: “As a [role] I want [action] so that [benefit]”.',
      placeholder:
        'As a merchant owner I want to create a promotion in a few steps so that weekend sales go up.',
    },
    roles_permissions: {
      label: 'What can each role do? Are there restricted actions?',
      help: 'Permissions per role: who can view, create, edit, delete or approve.',
    },
    in_scope: {
      label: 'What DOES this requirement include?',
      help: 'Functions, screens or capabilities that must be delivered.',
    },
    out_scope: {
      label: 'What does it NOT include (out of scope)?',
      help: 'What is explicitly left for later or is not part of this.',
    },
    screens: {
      label: 'What are the main screens or views?',
      help: 'A short list of each screen and what it is for.',
      placeholder:
        'e.g. Dashboard, Sales analytics, CRM, Inventory, Staff, Promotions, Social media.',
    },
    main_flow: {
      label: 'Describe the main flow step by step',
      help: 'The “happy path”: what the user does, in what order, until the task is complete.',
      placeholder:
        '1) Go to Promotions. 2) Choose offer type. 3) Set condition and reward. 4) Generate graphic. 5) Schedule dates. 6) Publish.',
    },
    actions: {
      label: 'What actions can the user perform?',
      help: 'Buttons, forms, filters, exports, etc. and what each one does.',
    },
    inputs_outputs: {
      label:
        'What data does the user enter and what result do they get for each action?',
      help: 'Inputs → outputs and consequences of each important action.',
    },
    alt_flows: {
      label: 'Are there alternative flows or exceptions?',
      help: 'What happens if data is missing, something fails or the user cancels?',
    },
    data_entities: {
      label: 'What information/data does it handle?',
      help: 'Relevant entities, fields, tables or columns.',
      placeholder:
        'e.g. promotion (name, type, condition, reward, dates, status), product, customer…',
    },
    business_rules: {
      label: 'What business rules apply?',
      help: 'Validations, calculations, conditions, limits, rounding, formulas.',
      placeholder:
        'e.g. only products over $9 qualify; a promo can’t overlap with another active one…',
    },
    states: {
      label: 'Are there states or state changes?',
      help: 'Object lifecycle (e.g. draft → scheduled → active → finished).',
    },
    integrations: {
      label: 'Does it connect with other systems, APIs or modules?',
      help: 'External services, gateways, other existing internal modules.',
    },
    dependencies: {
      label: 'What does it depend on to work?',
      help: 'Another team, a piece of data, a permission, a prior configuration.',
    },
    nfr: {
      label:
        'Are there performance, security, availability or accessibility requirements?',
      help: 'Response times, sensitive data, offline, languages, devices (mobile/desktop).',
    },
    constraints: {
      label: 'Are there technical, legal or business limitations?',
      help: 'Constraints the team must respect no matter what.',
    },
    acceptance: {
      label: 'Acceptance criteria',
      help: 'Recommended format (Gherkin): “Given [context], When [action], Then [expected result]”.',
      placeholder:
        'Given I am a merchant owner, When I publish a promo with valid dates, Then the promo becomes active and visible in the list.',
    },
    edge_cases: {
      label: 'What edge or error cases should we consider?',
      help: 'Messages, validations, empty states, invalid data, denied permissions.',
    },
    priority: {
      label: 'Priority',
      options: {
        critical: 'Critical',
        high: 'High',
        medium: 'Medium',
        low: 'Low',
      },
    },
    deadline: {
      label: 'Is there a target date or time dependency?',
      placeholder: 'e.g. before end of quarter / no fixed date',
    },
    assumptions: {
      label: 'What assumptions are you making and what questions remain open?',
      help: 'Everything that is currently an assumption or an unanswered question.',
    },
  },
}
