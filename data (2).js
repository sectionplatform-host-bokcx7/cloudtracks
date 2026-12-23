/* Cloud Tracks — data. كل سعر/ميعاد هنا اتأكد من الصفحة الرسمية بتاريخ 2026-12-23 */
window.DATA = {
  verified: "2026-12-23",
  verifiedLabel: "٢٣ ديسمبر ٢٠٢٦",
  tracks: [
    {
      id: "security",
      name: "أمن الكلاود",
      en: "Cloud Security",
      hue: "#4fe0c8",
      tagline: "تحمي حسابات الكلاود: صلاحيات، تشفير، وكشف تهديدات قبل ما تحصل.",
      demand: [
        "IAM وصلاحيات أقل ما يمكن (least privilege)",
        "شبكات وVPC وحدود الثقة بين الأنظمة",
        "تشفير وKMS وإدارة الأسرار",
        "مراقبة وكشف تهديدات: CloudTrail، GuardDuty، Security Hub",
        "امتثال: CIS Benchmarks، ISO 27001، PCI DSS"
      ],
      certs: [
        { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", provider: "AWS", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "أساسيات السحابة والمصطلحات. ابدأ بيها لو لسه جديد." },
        { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "أمن الكلاود مبني على فهم المعمارية، مش حفظ خدمات." },
        { name: "AWS Certified Security – Specialty", code: "SCS-C02", provider: "AWS", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "الشهادة الأساسية في المسار: هوية، تشفير، مراقبة، واستجابة." },
        { name: "Google Professional Cloud Security Engineer", provider: "Google Cloud", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-security-engineer", note: "لو شغلك على GCP أو شركة بتستخدمه." },
        { name: "CompTIA Security+", provider: "CompTIA", level: "أساس محايد", cost: "السعر على صفحة CompTIA", link: "https://www.comptia.org/certifications/security", note: "أساس أمني عام، مفيد لو لسه بتدخل المجال." }
      ],
      trainings: [
        { title: "Security Engineer (مسار كامل)", provider: "TryHackMe", level: "مبتدئ → متوسط", cost: "مجاني في الغرف المجانية · Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "غرف عملية على أدوات أمن حقيقية، مش فيديوهات." },
        { title: "Defending AWS", provider: "TryHackMe", level: "متوسط", cost: "Premium", link: "https://tryhackme.com/paths", note: "دفاع على AWS: اكتشاف واستجابة داخل بيئة سحابية." },
        { title: "AWS Security Fundamentals + labs", provider: "AWS Skill Builder", level: "مبتدئ", cost: "مجاني · اشتراك 29$/شهر", link: "https://skillbuilder.aws/", note: "المحتوى الرسمي من AWS، وفيه Free tier." },
        { title: "مسارات الشبكات والأمن", provider: "Mahara Tech (ITI)", level: "مختلف", cost: "مجاني", link: "https://maharatech.gov.eg/course/index.php", note: "منحة ITI المصرية، شهادات حضور مجانية." },
        { title: "كورسات Cloud Security", provider: "Coursera", level: "مختلف", cost: "المساعدة المالية متاحة", link: "https://www.coursera.org/browse/information-technology/cloud-computing", note: "تقدّم على financial aid وتاخد الكورس مجانًا." }
      ]
    },
    {
      id: "devsecops",
      name: "DevSecOps",
      en: "DevSecOps",
      hue: "#ff9f6e",
      tagline: "تدخّل الأمن جوّه خط الإنتاج: كود، صور، أسرار، وبنية تحتية — كله متفحص قبل النشر.",
      demand: [
        "CI/CD pipelines (GitHub Actions، GitLab CI)",
        "فحص الكود والتبعيات (SAST/SCA) وفحص صور الكونتينر",
        "إدارة الأسرار والمفاتيح",
        "IaC آمن (Terraform) وسياسات (OPA)",
        "مراقبة بعد النشر واستجابة للحوادث"
      ],
      certs: [
        { name: "AWS Certified Solutions Architect – Associate", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "الأساس اللي كل مسار AWS بيبني عليه." },
        { name: "AWS Certified DevOps Engineer – Professional", provider: "AWS", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "أقرب شهادة AWS للـDevSecOps: أتمتة، أمان، ومراقبة." },
        { name: "Certified Kubernetes Administrator (CKA)", provider: "CNCF / Linux Foundation", level: "متوسط → متقدم", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "امتحان عملي بالكامل. قوي جدًا في السوق." },
        { name: "HashiCorp Terraform Associate", provider: "HashiCorp", level: "Associate", cost: "السعر على صفحة HashiCorp", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "Terraform بقى لغة البنية التحتية." }
      ],
      trainings: [
        { title: "DevSecOps (مسار)", provider: "TryHackMe", level: "متوسط", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "أمن داخل pipeline فعلي." },
        { title: "DevOps وKubernetes وTerraform", provider: "KodeKloud", level: "مبتدئ → متقدم", cost: "من 15$/شهر (سنوي)", link: "https://kodekloud.com/", note: "مختبرات تفاعلية، أحسن من فيديوهات بس." },
        { title: "AWS Skill Builder — DevOps labs", provider: "AWS Skill Builder", level: "متوسط", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "Labs رسمية على AWS." }
      ]
    },
    {
      id: "devops",
      name: "Cloud DevOps",
      en: "Cloud DevOps",
      hue: "#7fc4ff",
      tagline: "تبني البنية التحتية وتسلّمها: كود يعمل، نشر آلي، ونظام بيراقب نفسه.",
      demand: [
        "Linux وشبكات (ده الأساس اللي كل حاجة فوقه)",
        "IaC: Terraform وCloudFormation",
        "Containers وKubernetes",
        "CI/CD وأتمتة النشر",
        "مراقبة وSLO وتعامل مع الأعطال"
      ],
      certs: [
        { name: "AWS Certified CloudOps Engineer – Associate", provider: "AWS", level: "Associate", cost: "السعر على صفحة AWS", link: "https://aws.amazon.com/certification/", note: "شهادة AWS الجديدة للعمليات السحابية." },
        { name: "AWS Certified DevOps Engineer – Professional", provider: "AWS", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الهدف النهائي في المسار ده على AWS." },
        { name: "Certified Kubernetes Administrator (CKA)", provider: "CNCF / Linux Foundation", level: "متقدم", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "Kubernetes هي قلب الـDevOps اليومين دول." }
      ],
      trainings: [
        { title: "Kubernetes وTerraform وCI/CD", provider: "KodeKloud", level: "مبتدئ → متقدم", cost: "من 15$/شهر (سنوي)", link: "https://kodekloud.com/", note: "مختبرات hands-on في المتصفح." },
        { title: "AWS Skill Builder — labs وexam prep", provider: "AWS Skill Builder", level: "مختلف", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "التحضير الرسمي لشهادات AWS." },
        { title: "مسارات الشبكات وLinux", provider: "Mahara Tech (ITI)", level: "مبتدئ", cost: "مجاني", link: "https://maharatech.gov.eg/course/index.php", note: "أساس Linux والشبكات بدون تكلفة." }
      ]
    },
    {
      id: "architecture",
      name: "Solutions Architecture",
      en: "Solutions Architecture",
      hue: "#b78bff",
      tagline: "تصمّم الحل: خدمات إيه، بتوصل إزاي، وبأي تكلفة — وتقنع العميل والteam.",
      demand: [
        "تصميم أنظمة متاحة (HA) وقابلة للتوسع",
        "اختيار الخدمة الصح والتكلفة الصح (cost optimization)",
        "شبكات وهوية وحدود بين الأنظمة",
        "الترحيل للسحابة (migration) وWell-Architected",
        "شرح التصميم وتوثيقه"
      ],
      certs: [
        { name: "AWS Certified Solutions Architect – Associate", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "أشهر شهادة سحابية في السوق، وأكثرها طلبًا." },
        { name: "AWS Certified Solutions Architect – Professional", provider: "AWS", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميمات معقدة ومتعددة الحسابات." },
        { name: "Google Professional Cloud Architect", provider: "Google Cloud", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-architect", note: "النسخة المعتمدة على GCP." },
        { name: "Microsoft Certified: Azure Solutions Architect Expert", provider: "Microsoft", level: "Expert", cost: "حوالي 165 USD للامتحان", link: "https://learn.microsoft.com/en-us/credentials/browse/", note: "لو شركتك على Azure." }
      ],
      trainings: [
        { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متوسط", cost: "برنامج تدريبي بمقعد امتحان", link: "https://support.manara.tech/knowledge/how-to-get-the-voucher-for", note: "مسار منظم + فرصة مقعد امتحان مجاني بشروط." },
        { title: "Well-Architected وexam prep", provider: "AWS Skill Builder", level: "متوسط", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "مراجعة الأعمدة الستة قبل الامتحان." },
        { title: "كورسات Cloud Architecture", provider: "Coursera", level: "مختلف", cost: "المساعدة المالية متاحة", link: "https://www.coursera.org/browse/information-technology/cloud-computing", note: "أساس أكاديمي من جامعات وشركات." }
      ]
    },
    {
      id: "aiml",
      name: "Cloud AI/ML",
      en: "Cloud AI & ML",
      hue: "#ff7ad0",
      tagline: "تبني وتشغّل موديلات وتطبيقات AI على السحابة: بيانات، تدريب، ونشر آمن.",
      demand: [
        "أساس ML: إحصاء، تدريب، تقييم",
        "خدمات AI المُدارة (SageMaker، Vertex AI، Azure AI)",
        "RAG وLLMs وتطبيقات Generative AI",
        "بيانات وpipelines للتدريب",
        "أمان ومسؤولية الموديل (guardrails)"
      ],
      certs: [
        { name: "AWS Certified AI Practitioner", provider: "AWS", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-ai-practitioner/", note: "مدخل سريع لـAI على AWS بدون كود كتير." },
        { name: "AWS Certified Machine Learning Engineer – Associate", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "بناء ونشر الموديلات على AWS." },
        { name: "AWS Certified Generative AI Developer – Professional", provider: "AWS", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/", note: "شهادة جديدة للـGenAI، والسوق بيتحرك ناحيتها." },
        { name: "Google Professional Machine Learning Engineer", provider: "Google Cloud", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/machine-learning-engineer", note: "النسخة المعتمدة على Vertex AI." },
        { name: "Microsoft Certified: Azure AI Engineer", provider: "Microsoft", level: "Associate", cost: "حوالي 165 USD للامتحان", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", note: "AI-102 لمنصات Azure." }
      ],
      trainings: [
        { title: "AWS Skill Builder — AI وML", provider: "AWS Skill Builder", level: "مبتدئ → متقدم", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "كورسات رسمية + exam prep للشهادات." },
        { title: "مسارات Generative AI وVertex AI", provider: "Google Skills", level: "مختلف", cost: "فيه محتوى مجاني + اشتراك", link: "https://skills.google/", note: "معامل Google Cloud التعليمية." },
        { title: "Machine Learning وAI", provider: "Coursera", level: "مبتدئ → متقدم", cost: "المساعدة المالية متاحة", link: "https://www.coursera.org/browse/information-technology/cloud-computing", note: "أساس رياضي قوي قبل الشهادات." }
      ]
    },
    {
      id: "pentest",
      name: "اختبار اختراق الكلاود",
      en: "Cloud Pentesting",
      hue: "#ff7a7a",
      tagline: "تهاجم بيئات سحابية بإذن: تلقى الثغرة، تثبت الأثر، وتكتب تقرير.",
      demand: [
        "شبكات وLinux وWindows",
        "Web app security (OWASP Top 10)",
        "AD وprivilege escalation",
        "أخطاء إعدادات الكلاود (S3 عام، IAM فضفاض، metadata)",
        "كتابة تقرير واستغلال مسؤول"
      ],
      certs: [
        { name: "TryHackMe — Jr Penetration Tester (شهادة المسار)", provider: "TryHackMe", level: "مبتدئ", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "أرخص وأسرع بداية عملية في المسار." },
        { name: "CompTIA PenTest+", provider: "CompTIA", level: "Associate", cost: "السعر على صفحة CompTIA", link: "https://www.comptia.org/certifications/security", note: "شهادة اختراق محايدة، معترف بيها في الجهات الحكومية." },
        { name: "OSCP (PEN-200)", provider: "OffSec", level: "متقدم", cost: "من 1,699 USD (كورس + امتحان)", link: "https://www.offsec.com/courses/pen-200/", note: "أصعب وأقوى شهادة عملية هنا، وبتحتاج وقت جدًا." },
        { name: "AWS Certified Security – Specialty", provider: "AWS", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "تفهم الدفاع عشان تهاجم صح." }
      ],
      trainings: [
        { title: "Web Security Academy", provider: "PortSwigger", level: "مبتدئ → متقدم", cost: "مجاني بالكامل", link: "https://portswigger.net/web-security", note: "أحسن محتوى web security مجاني موجود." },
        { title: "Web Application Pentesting وJr Penetration Tester", provider: "TryHackMe", level: "مبتدئ → متوسط", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "غرف عملية بتقييم ومسارات مرتبة." },
        { title: "PEN-200 (PWK)", provider: "OffSec", level: "متقدم", cost: "من 1,699 USD", link: "https://www.offsec.com/courses/pen-200/", note: "الكورس اللي بيجهزك للـOSCP." }
      ]
    },
    {
      id: "data",
      name: "بيانات الكلاود",
      en: "Cloud Data",
      hue: "#7ce0a3",
      tagline: "تبني pipelines ومستودعات بيانات على السحابة، وتخلي البيانات قابلة للاستخدام.",
      demand: [
        "SQL قوي (ده الأساس)",
        "Python ومعالجة بيانات",
        "مستودعات وlakehouse (Redshift، BigQuery، Snowflake)",
        "pipelines وETL/ELT",
        "جودة البيانات والتكلفة"
      ],
      certs: [
        { name: "AWS Certified Data Engineer – Associate", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-data-engineer-associate/", note: "شهادة AWS الأساسية لهندسة البيانات." },
        { name: "Google Professional Data Engineer", provider: "Google Cloud", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/data-engineer", note: "BigQuery وpipelines على GCP." },
        { name: "AWS Certified Machine Learning Engineer – Associate", provider: "AWS", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "لو البيانات بتتجه ناحية ML." }
      ],
      trainings: [
        { title: "Data Engineering وSQL وPython", provider: "Coursera", level: "مبتدئ → متوسط", cost: "المساعدة المالية متاحة", link: "https://www.coursera.org/browse/information-technology/cloud-computing", note: "أساسيات قوية قبل الشهادات." },
        { title: "AWS Skill Builder — Data labs", provider: "AWS Skill Builder", level: "متوسط", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "Glue وAthena وRedshift عملي." },
        { title: "Google Skills — Data وBigQuery", provider: "Google Skills", level: "مختلف", cost: "فيه محتوى مجاني + اشتراك", link: "https://skills.google/", note: "معامل BigQuery تعليمية." }
      ]
    }
  ],
  vouchers: [
    {
      id: "aws-pass-benefit",
      name: "AWS Exam Pass Benefit",
      provider: "AWS",
      status: "open",
      saving: "خصم 50% على أي امتحان AWS بعد أول شهادة",
      who: ["أي حد نجح في امتحان AWS واحد على الأقل"],
      deadline: null,
      link: "https://aws.amazon.com/certification/benefits/",
      note: "الخصم بيتطبق على أي امتحان تاني أو على التجديد — مش على أول امتحان. ده أرخص طريق لشهادة تانية."
    },
    {
      id: "aws-student-rewards",
      name: "AWS Student Rewards",
      provider: "AWS Builder Center",
      status: "open",
      saving: "فاوتشر 100$ لشهادة Foundational + كريدت AWS",
      who: ["طالب 18 سنة أو أكثر", "مسجل في جامعة أو معهد معتمد", "التحقق من الحالة الطلابية عبر SheerID"],
      deadline: null,
      link: "https://builder.aws.com/student-rewards",
      note: "7 badges = 10$ كريدت · 14 badge = 20$ كريدت · 21 badge = فاوتشر 100$. وأول مكافأة سنة Skill Builder كاملة بعد ما تكمل البروفايل."
    },
    {
      id: "aws-etc",
      name: "AWS ETC — فاوتشر الأعضاء",
      provider: "AWS",
      status: "closing",
      saving: "امتحان AWS مجاني بالكامل",
      who: ["أعضاء Emerging Talent Community اللي كانوا نشطين قبل إغلاقه في 9 ديسمبر 2026"],
      deadline: "31 ديسمبر 2026 · 12:00 UTC",
      link: "https://builder.aws.com/content/3KxsYBu5j0UNRrIFYX9ljwVc28S/aws-emerging-talent-community-is-retiring-on-9-december-2026-what-learners-need-to-know",
      note: "واحد لكل عضو، ومش مضمون. الرد من Pearson VUE بيوصل بحلول 15 يناير 2027. لو إنت عضو قديم وطلبت، خلّي عينك على الإيميل."
    },
    {
      id: "manara-exam-seat",
      name: "Manara — مقعد امتحان AWS",
      provider: "Manara",
      status: "open",
      saving: "مقعد امتحان AWS مجاني بعد إكمال المسار",
      who: [
        "مسجل في مسار AWS 1 أو 2 أو 3 على Manara",
        "4 mock exams بدرجة 80%+ في اثنين منهم",
        "إنهاء الكورس المطلوب + 100% في Reward & Exam quiz",
        "كله في خلال 6 أسابيع من بداية الجلسة",
        "تسليم استبيان المكافأة (Request Rewards)"
      ],
      deadline: "خلال 6 أسابيع من بداية الجلسة",
      link: "https://support.manara.tech/knowledge/referral-program-eligibility-requirements-for-the-exam-seat",
      note: "أوضح طريق لامتحان مجاني لو إنت في مصر والشرق الأوسط. الشروط صارمة في الميعاد — 6 أسابيع من أول جلسة."
    },
    {
      id: "aws-beta",
      name: "AWS Beta Exams",
      provider: "AWS",
      status: "open",
      saving: "سعر أقل من الامتحان العادي",
      who: ["أي حد، أول ما امتحان بيتا يتفتح للتسجيل"],
      deadline: null,
      link: "https://aws.amazon.com/certification/policies/before-testing/",
      note: "الامتحان البيتا متاح 1–3 شهور بس، ومرة واحدة للفرد. النتيجة بتطلع في 5 أيام عمل، والشهادة صلاحيتها 3 سنين زي العادي."
    },
    {
      id: "tryhackme-cert",
      name: "TryHackMe — خصم الشهادات",
      provider: "TryHackMe",
      status: "open",
      saving: "خصم 30% على شهادات TryHackMe",
      who: ["أي حد مشترك Premium"],
      deadline: "خلال 3 شهور من الشراء",
      link: "https://tryhackme.com/pricing",
      note: "Premium بـ16.99$/شهر أو 7.35$/شهر لو دفعت سنوي. ملاحظة: TryHackMe وقفت بيع vouchers الاشتراك."
    },
    {
      id: "coursera-aid",
      name: "Coursera Financial Aid",
      provider: "Coursera",
      status: "open",
      saving: "الكورس مجانًا بالكامل",
      who: ["أي متعلم محتاج — بتقدم طلب وبتتحول للمراجعة"],
      deadline: null,
      link: "https://www.coursera.support/s/article/learner-000001455",
      note: "بتقدم على الكورس نفسه (مش Coursera Plus)، وبتستنى الموافقة. طريقة معروفة إنها بتنجح مع الطلبة."
    }
  ]
};
