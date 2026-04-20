// TOGAF 考试速记数据
module.exports = {
  keywords: [
    {
      id: 'k1',
      word: 'ADM',
      definition: '架构开发方法 (Architecture Development Method)',
      highlight: 'TOGAF核心方法论，9个阶段的迭代循环'
    },
    {
      id: 'k2',
      word: 'Enterprise Continuum',
      definition: '企业连续体',
      highlight: '从通用架构到组织特定解决方案的演进'
    },
    {
      id: 'k3',
      word: 'Architecture Vision',
      definition: '架构愿景',
      highlight: 'Phase A的核心输出，定义转型目标'
    },
    {
      id: 'k4',
      word: 'Baseline Architecture',
      definition: '基线架构',
      highlight: '当前状态架构，作为变更的起点'
    },
    {
      id: 'k5',
      word: 'Target Architecture',
      definition: '目标架构',
      highlight: '期望达到的未来状态架构'
    },
    {
      id: 'k6',
      word: 'Gap Analysis',
      definition: '差距分析',
      highlight: '识别基线与目标之间的差距项'
    },
    {
      id: 'k7',
      word: 'Architecture Principles',
      definition: '架构原则',
      highlight: '指导架构决策的规则，Preliminary阶段输出'
    },
    {
      id: 'k8',
      word: 'Building Block',
      definition: '构建块',
      highlight: '可复用的架构组件，分解决方案和架构两类'
    },
    {
      id: 'k9',
      word: 'Architecture Board',
      definition: '架构委员会',
      highlight: '负责架构治理和决策的机构'
    },
    {
      id: 'k10',
      word: 'Architecture Contract',
      definition: '架构契约',
      highlight: 'Phase F输出，业务与IT的正式协议'
    },
    {
      id: 'k11',
      word: 'Stakeholder Management',
      definition: '利益相关者管理',
      highlight: '识别、分析和管理干系人需求'
    },
    {
      id: 'k12',
      word: 'TOGAF Content Framework',
      definition: 'TOGAF内容框架',
      highlight: '定义架构产出物的结构化方法'
    }
  ],
  mnemonics: [
    {
      id: 'm1',
      title: 'ADM 九阶段记忆口诀',
      content: '预A愿景B业务，C信D技E机会，F迁移G治理，H变更永不休',
      explanation: 'Preliminary → A → B → C → D → E → F → G → H'
    },
    {
      id: 'm2',
      title: 'Phase A 输出记忆',
      content: '愿景输出三件套：原则、路线图、影响评估',
      explanation: 'Architecture Vision, Candidate Architecture Roadmap, Architecture Impact Assessment'
    },
    {
      id: 'm3',
      title: 'Phase BCD 输出区别',
      content: 'B看业务能力，C看数据应用，D看技术平台',
      explanation: 'Business/Information Systems/Data Technology'
    },
    {
      id: 'm4',
      title: 'Phase E 核心任务',
      content: 'E阶段定方案，积压清单不能忘',
      explanation: 'Opportunities & Solutions: Define Implementation Plan, Management'
    },
    {
      id: 'm5',
      title: 'Phase G 治理重点',
      content: 'G阶段管合规，契约遵从要记牢',
      explanation: 'Implementation Governance: Compliance, Contract Adherence'
    },
    {
      id: 'm6',
      title: '架构工件分类',
      content: '目录产出跨三类，矩阵-catalogue-catalog',
      explanation: 'Deliverable分类: Catalog, Matrix, Diagram'
    },
    {
      id: 'm7',
      title: '预备阶段目的',
      content: '预备阶段定框架，能力评估不能落',
      explanation: 'Establishing an Architecture Framework, Capability Assessment'
    },
    {
      id: 'm8',
      title: '利益相关者分析',
      content: '干系人分析用矩阵，职权利益要对应',
      explanation: 'Stakeholder Matrix: Power/Interest Grid'
    }
  ],
  comparisons: [
    {
      id: 'c1',
      title: '基线架构 vs 目标架构',
      points: [
        '基线架构 = 当前状态架构 (As-Is)',
        '目标架构 = 未来状态架构 (To-Be)',
        '差距分析连接两者'
      ],
      examTip: '考试中注意题目问的是当前还是未来状态'
    },
    {
      id: 'c2',
      title: '架构构建块 vs 解决方案构建块',
      points: [
        '架构构建块 (ABB) = 描述性的，与实现无关',
        '解决方案构建块 (SBB) = 具体的，可实现的',
        'ABB + 具体需求 = SBB'
      ],
      examTip: 'ABB是WHAT，SBB是HOW'
    },
    {
      id: 'c3',
      title: '架构原则 vs 业务原则',
      points: [
        '业务原则 = 描述业务的核心价值观',
        '架构原则 = 支撑业务原则的技术决策规则',
        '架构原则必须符合业务原则'
      ],
      examTip: '两层原则要区分，不能混淆'
    },
    {
      id: 'c4',
      title: '架构愿景 vs 架构路线图',
      points: [
        '架构愿景 = 定性的战略方向',
        '架构路线图 = 定量的实施计划',
        '愿景指导路线图制定'
      ],
      examTip: 'Phase A输出愿景，Phase F输出路线图'
    },
    {
      id: 'c5',
      title: 'Phase B vs Phase C vs Phase D',
      points: [
        'B: 业务架构 - 组织、流程、业务能力',
        'C: 信息系统架构 - 数据、应用系统',
        'D: 技术架构 - 基础设施、中间件'
      ],
      examTip: 'B决定C，C决定D，自上而下'
    },
    {
      id: 'c6',
      title: 'Catalog vs Matrix vs Diagram',
      points: [
        'Catalog (目录) = 清单列表',
        'Matrix (矩阵) = 关系对照',
        'Diagram (图) = 可视化展示'
      ],
      examTip: '三类工件要能区分用途'
    }
  ],
  ioSummary: [
    {
      phase: 'Preliminary',
      keyInputs: '企业架构工作请求、业务原则',
      keyOutputs: '架构原则、架构框架'
    },
    {
      phase: 'Phase A',
      keyInputs: '架构工作请求书、业务原则',
      keyOutputs: '架构愿景、候选架构路线图'
    },
    {
      phase: 'Phase B',
      keyInputs: '架构愿景、业务原则',
      keyOutputs: '业务架构、业务服务目录'
    },
    {
      phase: 'Phase C',
      keyInputs: '目标业务架构',
      keyOutputs: '数据架构、应用架构'
    },
    {
      phase: 'Phase D',
      keyInputs: '目标信息系统架构',
      keyOutputs: '技术架构、技术标准'
    },
    {
      phase: 'Phase E',
      keyInputs: 'B/C/D架构输出',
      keyOutputs: '实施路线图、积压清单'
    },
    {
      phase: 'Phase F',
      keyInputs: '实施路线图、约束条件',
      keyOutputs: '迁移计划、项目章程'
    },
    {
      phase: 'Phase G',
      keyInputs: '架构合同、实施计划',
      keyOutputs: '合规评估、治理报告'
    },
    {
      phase: 'Phase H',
      keyInputs: '架构变更请求',
      keyOutputs: '更新架构、变更评估'
    }
  ]
}
