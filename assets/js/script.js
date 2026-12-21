'use strict';

const i18n = {
  en: {
    'document.title': 'Songyang Ding | Personal Homepage',
    'profile.role': 'Research Assistant · MINT',
    'sidebar.showContacts': 'Show Contacts',
  'sidebar.email': 'Email',
  'sidebar.phone': 'Phone',
  'sidebar.birthday': 'Birthday',
  'sidebar.location': 'Location',
    'wechat.title': 'Add me on WeChat',
    'wechat.text': 'Scan the QR code to add my WeChat.',
    'wechat.fallback': 'QR code image not found yet.',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.education': 'Education',
    'about.title': 'About me',
    'about.p1': 'I am a research assistant at MINT, Shanghai Jiao Tong University. I graduated from Imperial College London with Distinction in the MSc in Applied Computational Science and Engineering.',
    'about.p2': 'I study how robots use past observations to track progress and decide when to stop searching. My earlier work includes reconstructing Mars imagery with HiPredict, improving tool use in Qwen, and studying visual reasoning. I’m also interested in model alignment, scalable training and real-world deployment.',
    'about.servicesTitle': "What I'm doing",
  'service.software.title': 'AI Agent Development',
  'service.software.desc': 'Designed and implemented multi-step Deep Research agents using LangGraph and DeerFlow to automate technical intelligence synthesis across GitHub, Hugging Face, and arXiv. Built ReAct and Plan–Execute–Verify workflows with schema-constrained outputs to improve execution reliability, research throughput, and final report consistency.',
    'service.llm.title': 'Large Language Models',
    'service.llm.desc': 'Experienced in parameter-efficient fine-tuning and LLM optimization, including LoRA, QLoRA, GRPO, DAPO, and GSPO. Worked on adapting large language models for domain-specific tasks with a focus on training efficiency, controllable outputs, and performance optimization.',
  'service.ml.title': 'Diffusion Modeling',
    'service.ml.desc': 'For HiPredict, I compared denoising diffusion models and flow matching for reconstructing the missing RED4 channel in HiRISE images of Mars. I also tested how different guidance strategies affected the reconstruction.',
    'service.cv.title': 'Computer Vision & Multimodal AI',
    'service.cv.desc': 'Specialized in object detection, image classification, visual question answering, and diffusion-based image reconstruction. Implemented and adapted state-of-the-art architectures including YOLO, CLIP, SigLIP, and multimodal generative models for vision-language and image generation tasks.',
    'resume.education': 'Education',
    'edu.imperial.title': 'Imperial College London',
    'edu.imperial.desc': 'MSc in Applied Computational Science and Engineering, awarded with Distinction',
    'edu.southampton.title': 'University of Southampton',
    'edu.southampton.desc1': 'BSc in Computer Science (First Class Honours Received)',
    'edu.southampton.desc2': 'Awards: Southampton International Merit Scholarship, F1 in Schools National Bronze Award',
    'edu.southampton.desc3': 'Relevant modules: Machine Learning, Deep Learning, Computer Vision, Distributed Systems',
  'edu.clifton.title': 'Clifton College',
  'edu.clifton.desc1': 'Subjects: Mathematics(A*), Further Mathematics(A*), Physics(A*) and Computer Science(A*)',
  'edu.clifton.desc2': 'Received Academic Scholarship from Keasbey Memorial Foundation.',
  'edu.clifton.desc3': 'Invited to the British Mathematical Olympiad Round One and Round Two in 2020.',
    'resume.work': 'Work Experience',
    'work.mint.title': 'Research Assistant · MINT, Shanghai Jiao Tong University',
    'work.mint.current': 'Current',
    'work.saia.title': 'Shanghai Artificial Intelligence Industry Association - Summer Internship',
    'work.saia.desc1': 'Tech stack: DeerFlow, ReAct, Pydantic, FAISS, RAG, OpenAI API.',
    'work.saia.desc2': 'Built a multi-step Deep Research Agent with a ReAct-style tool-calling loop to automatically gather and synthesize open-source/project intelligence from GitHub, HuggingFace, and ArXiv.',
    'work.saia.desc3': 'Introduced a Plan-Execute-Verify architecture with schema-constrained outputs using Pydantic, improving report production efficiency by 5× and reducing manual verification error rate by 40%.',
    'work.midu.title': 'Midu Technology - Algorithm Engineering Intern',
    'work.midu.desc1': 'Tech stack: YOLOv8, RAM, CLIP, PyTorch, OpenCV.',
    'work.midu.desc2': 'Designed a YOLO + RAM cascade architecture for flag compliance analysis (e.g., stain/damage recognition), combining detection and open-vocabulary semantic classification under limited labeled data.',
    'work.midu.desc3': 'Improved cross-modal representation consistency through feature alignment and confidence-weighted fusion, achieving a 15% accuracy gain over CLIP baseline.',
  'work.yuanlong.title': 'Yuanlong Yato - Summer Internship',
  'work.yuanlong.desc1': 'Experienced working under a high-pressure and time-critical environment and learned advertising and marketing in the Metaverse industry.',
  'work.yuanlong.desc2': 'Participated in research and proposal development for Cartier Metaverse marketing initiatives.',
  'work.waic.title': 'World Artificial Intelligence Conference',
  'work.waic.desc1': 'Led a team of five members to support international journalists with conference communication and inquiries, developing strong leadership and task coordination skills.',
    'resume.projects': 'Project Experience',
    'project.hirise.meta': 'Apr 2026 — Jun 2026 · Submitted to LPSC',
    'robo.venue': 'arXiv Preprint',
    'robo.date': 'Dec 2026',
    'robo.meta': 'Dec 2026 · arXiv preprint',
    'robo.lede': 'A robot pulls two cans from a box of packing foam. How does it know whether a third is still buried? In five simulated household tasks, we test whether multimodal agents can find every hidden object and decide when to stop, even when there was nothing to find.',
    'robo.paper': 'Paper',
    'robo.code': 'GitHub',
    'robo.title': 'RoboRookie · Hidden-state search in dual-arm manipulation',
    'robo.desc': 'Agents control two robot arms to search drawers, unpack boxes and inspect objects. We compare RGB, RGB-D and Oracle observations to study how depth, object poses and target counts affect search and stopping decisions.',
    'project.hirise.title': 'HiPredict · Reconstructing the missing HiRISE RED4 channel',
  'project.jump': '[Open ->]',
    'project.hirise.desc1': 'PyTorch · U-Net · DDPM · Flow Matching',
    'project.hirise.desc2': 'I trained image reconstruction models to estimate missing RED4 data from other HiRISE channels after a detector on NASA’s Mars Reconnaissance Orbiter partially failed.',
    'project.qwen.title': 'Qwen3.5 REFOCUS Agent',
    'project.qwen.desc1': 'Tech stack: LlamaFactory, verl, LoRA, Qwen3.5, GRPO/DAPO/GSPO.',
    'project.qwen.desc2': 'Addressed grounding coordinate precision limitations in multimodal tool-calling for Qwen3.5-9B by applying LoRA fine-tuning in LlamaFactory to enforce REFOCUS invocation patterns and bbox output formatting.',
    'project.qwen.desc3': 'Implemented RL optimization with IoU + answer correctness composite rewards in the verl framework, and systematically compared GRPO, DAPO, and GSPO convergence behavior on coordinate quality and task accuracy.',
    'project.clevr.title': 'CLEVR Visual Question Answering (VQA) Research Project',
    'project.clevr.desc1': 'Tech stack: Deep Thinking, PyTorch, Cross Attention, VLM, MAC.',
    'project.clevr.desc2': 'Proposed the MAC-DTL hybrid architecture by decoupling and integrating Memory-Attention-Composition (MAC) with Deep Thinking Loop, then systematically evaluated extrapolation and convergence stability.',
    'project.clevr.desc3': 'Achieved 97.4% accuracy on CLEVR test set, and designed a MAC_DTL_Specific variant with step-specific parameters in the Control Unit that kept performance degradation under 0.1% as reasoning depth increased.',
    'resume.competition': 'Competition Experience',
    'comp.bmo.title': 'British Mathematical Olympiad (BMO) Round Two',
    'comp.bmo.desc': 'Competed in UK national-level mathematics competition and advanced to Round Two.',
    'skills.title': 'My skills',
    'skills.s1': 'Python / AI Engineering',
    'skills.s2': 'Multimodal & Computer Vision',
    'skills.s3': 'LLM Fine-tuning / RLHF / Agent Systems',
    'skills.s4': 'Java / C++ / SQL / Docker / Git / Linux'
  },
  zh: {
    'document.title': '丁颂洋 | 个人主页',
    'profile.role': 'MINT 研究助理',
    'sidebar.showContacts': '显示联系方式',
  'sidebar.email': '邮箱',
  'sidebar.phone': '电话',
  'sidebar.birthday': '生日',
  'sidebar.location': '所在地',
    'nav.about': '关于我',
    'nav.projects': '项目',
    'nav.education': '教育',
    'about.title': '关于我',
    'about.p1': '我现任上海交通大学 MINT 实验室研究助理，毕业于帝国理工学院应用计算科学与工程硕士项目，获 Distinction。',
    'about.p2': '我研究机器人如何利用过去的观察判断任务进度，以及何时可以停止搜索。此前的工作包括用 HiPredict 重建火星遥感图像、优化 Qwen 的工具调用，以及研究视觉推理。我也关注模型对齐、大规模训练和实际部署。',
    'about.servicesTitle': '我在做什么',
  'service.software.title': 'AI 智能体开发',
  'service.software.desc': '使用 LangGraph 与 DeerFlow 设计并实现多步 Deep Research 智能体，自动化整合 GitHub、Hugging Face 与 arXiv 上的技术情报。构建 ReAct 与 Plan–Execute–Verify 工作流，并通过 schema 约束输出提升执行可靠性、研究吞吐量与最终报告一致性。',
    'service.llm.title': '大语言模型',
    'service.llm.desc': '具备参数高效微调与 LLM 优化经验，包括 LoRA、QLoRA、GRPO、DAPO 和 GSPO。曾针对特定领域任务适配大语言模型，重点关注训练效率、可控输出与性能优化。',
  'service.ml.title': '扩散模型',
    'service.ml.desc': '在 HiPredict 项目中，我比较了去噪扩散模型与流匹配方法在重建火星 HiRISE 影像缺失的 RED4 通道时的表现，并分析了不同引导策略对重建效果的影响。',
    'service.cv.title': '计算机视觉与多模态 AI',
    'service.cv.desc': '专注目标检测、图像分类、视觉问答与基于扩散模型的图像重建。实现并适配 YOLO、CLIP、SigLIP 等先进架构，以及面向视觉语言和图像生成任务的多模态生成模型。',
    'resume.education': '教育背景',
    'edu.imperial.title': '帝国理工学院（Imperial College London）',
    'edu.imperial.desc': '应用计算科学与工程硕士，获 Distinction',
    'edu.southampton.title': '南安普顿大学（University of Southampton）',
    'edu.southampton.desc1': '计算机科学学士（一等荣誉）',
    'edu.southampton.desc2': '奖项：优秀国际留学生奖学金、F1 in Schools 全国铜奖',
    'edu.southampton.desc3': '核心课程：机器学习、深度学习、计算机视觉、分布式系统',
  'edu.clifton.title': '克利夫顿学院（Clifton College）',
  'edu.clifton.desc1': '主修：数学（A*）、高等数学（A*）、物理（A*）、计算机科学（A*）',
  'edu.clifton.desc2': '获 Keasbey Memorial Foundation 学术奖学金。',
  'edu.clifton.desc3': '于 2020 年受邀参加英国数学奥林匹克 BMO 第一轮与第二轮。',
    'resume.work': '工作经历',
    'work.mint.title': '上海交通大学 MINT 实验室 · 研究助理',
    'work.mint.current': '至今',
    'work.saia.title': '上海市人工智能行业协会 - 算法工程实习生',
    'work.saia.desc1': '技术栈：DeerFlow、ReAct、Pydantic、FAISS、RAG、OpenAI API。',
    'work.saia.desc2': '基于 ReAct 工具调用循环构建多步 Deep Research Agent，自动抓取并整合 GitHub、HuggingFace、ArXiv 的项目与论文信息。',
    'work.saia.desc3': '设计 Plan-Execute-Verify 三阶段架构，并以 Pydantic 约束输出格式，报告产出效率提升 5×，人工校验误差率降低 40%。',
    'work.midu.title': '蜜度（Midu）- 算法工程实习生',
    'work.midu.desc1': '技术栈：YOLOv8、RAM、CLIP、PyTorch、OpenCV。',
    'work.midu.desc2': '面向国旗图像安全合规场景，设计 YOLO + RAM 级联架构，实现低标注条件下的候选区域检测与开放词汇语义分类。',
    'work.midu.desc3': '通过特征对齐与置信度加权融合增强跨模态一致性，相比 CLIP baseline 准确率提升 15%。',
  'work.yuanlong.title': '元隆雅图（Yuanlong Yato）- 暑期实习',
  'work.yuanlong.desc1': '学习并参与元宇宙行业的广告与营销实践。',
  'work.yuanlong.desc2': '参与卡地亚（Cartier）元宇宙营销方案调研与提案。',
  'work.waic.title': '世界人工智能大会（WAIC）',
  'work.waic.desc1': '带领 5 人小组协助国际媒体与大会沟通并处理咨询，提升了任务管理与团队领导能力。',
    'resume.projects': '项目经历',
    'project.hirise.meta': '2026 年 4 月 — 6 月 · 已投稿 LPSC',
    'robo.venue': 'arXiv 预印本',
    'robo.date': '2026 年 12 月',
    'robo.meta': '2026 年 12 月 · arXiv 预印本',
    'robo.lede': '机器人从泡沫填充的纸箱里取出两个罐头后，怎么判断下面还有没有第三罐？我们设计了五项模拟家务任务，测试多模态智能体能否找全被遮挡的物品，并自主判断何时停止搜索。有些场景里，目标从一开始就不存在。',
    'robo.paper': '论文',
    'robo.code': '项目代码',
    'robo.title': 'RoboRookie · 双臂机器人隐状态搜索基准',
    'robo.desc': '智能体操控双臂机器人打开抽屉、翻找包裹、检查物品。我们在 RGB、RGB-D 和 Oracle 三种条件下评测，分析深度信息、物体位姿和目标数量对搜索与停止决策的影响。',
    'project.hirise.title': 'HiPredict · 火星 HiRISE 影像的 RED4 通道重建',
  'project.jump': '【跳转->】',
    'project.hirise.desc1': 'PyTorch · U-Net · DDPM · 流匹配',
    'project.hirise.desc2': 'NASA 火星勘测轨道飞行器上的 HiRISE 探测器部分失效后，部分观测缺少 RED4 数据。我训练了图像重建模型，利用其他通道的观测估算缺失的 RED4 数据。',
    'project.qwen.title': 'Qwen3.5 REFOCUS Agent',
    'project.qwen.desc1': '技术栈：LlamaFactory、verl、LoRA、Qwen3.5、GRPO/DAPO/GSPO。',
    'project.qwen.desc2': '针对 Qwen3.5-9B 多模态工具调用中的坐标精度问题，使用 LlamaFactory 进行 LoRA 微调，学习 REFOCUS 工具调用范式与 bbox 输出格式。',
    'project.qwen.desc3': '在 verl 中引入 IoU + 答案正确率复合奖励，系统比较 GRPO、DAPO、GSPO 在坐标精度与答案质量上的收敛表现。',
    'project.clevr.title': 'CLEVR 视觉问答（VQA）研究项目',
    'project.clevr.desc1': '技术栈：Deep Thinking、PyTorch、Cross Attention、VLM、MAC。',
    'project.clevr.desc2': '提出 MAC-DTL 混合架构，将 MAC 与 Deep Thinking Loop 解耦融合，并系统评估外推能力与收敛稳定性。',
    'project.clevr.desc3': 'CLEVR 测试集准确率达到 97.4%，并通过 MAC_DTL_Specific 变体在推理复杂度提升时将性能退化控制在 0.1% 以内。',
    'resume.competition': '竞赛经历',
    'comp.bmo.title': '英国国家数学奥林匹克（BMO）Round Two',
    'comp.bmo.desc': '参加英国国家级数学竞赛并晋级第二轮。',
    'skills.title': '技能',
    'skills.s1': 'Python / AI 工程',
    'skills.s2': '多模态与计算机视觉',
    'skills.s3': 'LLM 微调 / RLHF / Agent 系统',
    'skills.s4': 'Java / C++ / SQL / Docker / Git / Linux'
  }
};

Object.assign(i18n.zh, {
  'wechat.title': '\u6dfb\u52a0\u6211\u7684\u5fae\u4fe1',
  'wechat.text': '\u626b\u63cf\u4e8c\u7ef4\u7801\u6dfb\u52a0\u5fae\u4fe1\u597d\u53cb\u3002',
  'wechat.fallback': '\u5c1a\u672a\u627e\u5230\u5fae\u4fe1\u4e8c\u7ef4\u7801\u56fe\u7247\u3002'
});

const setLanguage = (lang) => {
  const selectedLang = i18n[lang] ? lang : 'en';
  const dict = i18n[selectedLang];

  document.documentElement.lang = selectedLang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict['document.title'];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === selectedLang);
  });

  localStorage.setItem('homepage-lang', selectedLang);
};



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });

const wechatOpenBtn = document.querySelector("[data-wechat-open]");
const wechatModal = document.querySelector("[data-wechat-modal]");
const wechatCloseBtns = document.querySelectorAll("[data-wechat-close]");
const wechatQr = document.querySelector("[data-wechat-qr]");

const toggleWechatModal = function (forceOpen) {
  if (!wechatModal) return;

  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !wechatModal.classList.contains("active");

  if (shouldOpen) {
    wechatModal.hidden = false;
  }

  wechatModal.classList.toggle("active", shouldOpen);
  wechatModal.setAttribute("aria-hidden", String(!shouldOpen));

  if (!shouldOpen) {
    wechatModal.hidden = true;
  }
};

if (wechatOpenBtn) {
  wechatOpenBtn.addEventListener("click", function () { toggleWechatModal(true); });
}

for (let i = 0; i < wechatCloseBtns.length; i++) {
  wechatCloseBtns[i].addEventListener("click", function () { toggleWechatModal(false); });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && wechatModal && wechatModal.classList.contains("active")) {
    toggleWechatModal(false);
  }
});

if (wechatQr) {
  const markWechatQrMissing = function () {
    const qrBox = wechatQr.closest(".wechat-modal__qr");
    if (qrBox) qrBox.classList.add("is-missing");
  };

  wechatQr.addEventListener("error", markWechatQrMissing);

  if (wechatQr.complete && wechatQr.naturalWidth === 0) {
    markWechatQrMissing();
  }
}



// // testimonials variables
// const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
// const modalContainer = document.querySelector("[data-modal-container]");
// const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
// const overlay = document.querySelector("[data-overlay]");

// // modal variable
// const modalImg = document.querySelector("[data-modal-img]");
// const modalTitle = document.querySelector("[data-modal-title]");
// const modalText = document.querySelector("[data-modal-text]");

// // modal toggle function
// const testimonialsModalFunc = function () {
//   modalContainer.classList.toggle("active");
//   overlay.classList.toggle("active");
// }

// // add click event to all modal items
// for (let i = 0; i < testimonialsItem.length; i++) {

//   testimonialsItem[i].addEventListener("click", function () {

//     modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
//     modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
//     modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
//     modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

//     testimonialsModalFunc();

//   });

// }

// // add click event to modal close button
// modalCloseBtn.addEventListener("click", testimonialsModalFunc);
// overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) {
      selectValue.innerText = this.innerText;
    }
    if (select) {
      elementToggleFunc(select);
    }
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) {
      selectValue.innerText = this.innerText;
    }
    filterFunc(selectedValue);

    if (lastClickedBtn) {
      lastClickedBtn.classList.remove("active");
    }
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form && form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.dataset.navTarget || this.innerHTML.toLowerCase();

    for (let i = 0; i < pages.length; i++) {
      pages[i].classList.toggle("active", pages[i].dataset.page === targetPage);
    }

    for (let i = 0; i < navigationLinks.length; i++) {
      navigationLinks[i].classList.toggle("active", navigationLinks[i] === this);
    }

    window.scrollTo(0, 0);

  });
}

const langButtons = document.querySelectorAll('[data-lang-btn]');
const cachedLang = localStorage.getItem('homepage-lang') || 'en';


/* POMDP_I18N:START */
Object.assign(i18n.en, {
  'pomdp.badge': 'Benchmark',
  'pomdp.domain': 'Embodied AI · Progress Reward Models',
  'pomdp.title': 'POMDP-Bench: progress rewards read from history, not just the frame',
  'pomdp.lede': 'A 53-task, 2,209-trajectory benchmark for progress reward models in robot manipulation. It tests whether a model can use interaction history to recover stage, failure, and recovery from frames that look almost identical to the start.',
  'pomdp.stat1': 'tasks',
  'pomdp.stat2': 'trajectories',
  'pomdp.stat3': 'FoREST Spearman correlation on ten failure-and-recovery trajectories',
  'pomdp.caption': 'Progress along one failure-and-recovery trajectory: the curve drops when the attempt fails and climbs again as the robot recovers.',
  'pomdp.cta': 'Read the full study →',
  'project.pomdp.title': 'POMDP-Bench: Progress Reward Model Benchmark for Robot Manipulation',
  'project.pomdp.meta': 'Research project · benchmark design and model evaluation',
  'project.pomdp.desc1': 'Scope: POMDP framing, stage-level annotation, progress reward models, correlation analysis.',
  'project.pomdp.desc2': 'Benchmark spanning 53 tasks and 2,209 trajectories, probing repeated counting, latent state, subtask ordering, and failure and recovery; seven models were evaluated, and agreement in overall trend was found to still hide missed failures.'
});

Object.assign(i18n.zh, {
  'pomdp.badge': '研究基准',
  'pomdp.domain': '具身智能 · 进度奖励模型',
  'pomdp.title': 'POMDP-Bench：从操作历史而不只是画面读取进度',
  'pomdp.lede': '面向机器人操作进度奖励模型的 53 项任务、2,209 条轨迹基准，考查模型能否利用操作历史，从几乎与起点相同的画面中还原阶段、失败与恢复。',
  'pomdp.stat1': '项任务',
  'pomdp.stat2': '条轨迹',
  'pomdp.stat3': '十条失败与恢复轨迹上 FoREST 的 Spearman 相关系数',
  'pomdp.caption': '一条失败与恢复轨迹上的进度：尝试失败时进度回落，机器人恢复后再次上升。',
  'pomdp.cta': '阅读完整研究 →',
  'project.pomdp.title': 'POMDP-Bench：机器人操作进度奖励模型基准',
  'project.pomdp.meta': '研究项目 · 基准设计与模型评测',
  'project.pomdp.desc1': '范围：POMDP 建模、逐阶段标注、进度奖励模型、相关性分析。',
  'project.pomdp.desc2': '基准涵盖 53 项任务、2,209 条轨迹，分别考查重复计数、隐含状态、子任务顺序以及失败与恢复；对七种模型的评测发现，总体趋势吻合仍可能掩盖对失败的漏判。'
});
/* POMDP_I18N:END */
setLanguage(cachedLang);

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});
