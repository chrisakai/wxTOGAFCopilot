// TOGAF ADM 各阶段输入输出数据
module.exports = {
  phases: [
    {
      id: 'preliminary',
      name: '预备阶段',
      alias: 'Preliminary Phase',
      inputs: [
        { id: 'p1', name: '企业架构工作请求', desc: '发起架构工作的正式请求文档' },
        { id: 'p2', name: '架构工作说明书', desc: '定义架构项目的范围、目标和约束' },
        { id: 'p3', name: '业务原则/目标/战略', desc: '企业业务愿景和战略目标' },
        { id: 'p4', name: '现有架构框架', desc: '当前使用的架构方法和工具' },
        { id: 'p5', name: '治理框架和战略', desc: '企业IT治理政策和流程' }
      ],
      outputs: [
        { id: 'p6', name: '架构原则', desc: '指导架构决策的基本原则' },
        { id: 'p7', name: '架构工作请求书(ART)', desc: '正式的架构工作请求文档' },
        { id: 'p8', name: '企业架构框架', desc: '定制的架构方法和工具' },
        { id: 'p9', name: '架构治理框架', desc: '架构审查和决策流程' },
        { id: 'p10', name: '架构能力评估', desc: '当前架构能力成熟度评估' }
      ]
    },
    {
      id: 'vision',
      name: 'A 愿景阶段',
      alias: 'Phase A: Architecture Vision',
      inputs: [
        { id: 'a1', name: '架构工作请求书', desc: '项目启动依据' },
        { id: 'a2', name: '业务原则/目标/战略', desc: '战略业务目标' },
        { id: 'a3', name: '企业架构框架', desc: '采用的架构方法' },
        { id: 'a4', name: '架构治理框架', desc: '治理流程和要求' },
        { id: 'a5', name: '现有架构文档', desc: '基线架构描述' },
        { id: 'a6', name: '否定因素', desc: '项目约束和风险' }
      ],
      outputs: [
        { id: 'a7', name: '架构愿景', desc: '架构转型的战略视图' },
        { id: 'a8', name: '架构原则', desc: '更新的架构原则' },
        { id: 'a9', name: '候选架构路线图', desc: '可能的转型路径' },
        { id: 'a10', name: '业务原则/目标/战略', desc: '确认的业务需求' },
        { id: 'a11', name: '变更请求', desc: '对现有系统的变更需求' },
        { id: 'a12', name: '架构影响评估', desc: '变更的影响分析' }
      ]
    },
    {
      id: 'business',
      name: 'B 业务架构',
      alias: 'Phase B: Business Architecture',
      inputs: [
        { id: 'b1', name: '架构愿景', desc: '战略架构方向' },
        { id: 'b2', name: '企业架构框架', desc: '架构方法论' },
        { id: 'b3', name: '现有架构描述', desc: '基线业务架构' },
        { id: 'b4', name: '业务原则/目标/战略', desc: '业务驱动因素' },
        { id: 'b5', name: '架构原则', desc: '设计约束' },
        { id: 'b6', name: '变更请求', desc: '已批准的变更需求' }
      ],
      outputs: [
        { id: 'b7', name: '目标架构描述-业务', desc: '业务架构愿景' },
        { id: 'b8', name: '业务架构组件', desc: '业务角色/组织结构' },
        { id: 'b9', name: '业务服务目录', desc: '业务能力清单' },
        { id: 'b10', name: '业务交互模型', desc: '业务流程和信息流' },
        { id: 'b11', name: '业务转型路线图', desc: '业务变更计划' },
        { id: 'b12', name: '业务架构原则', desc: '业务设计原则' },
        { id: 'b13', name: '影响评估', desc: '架构变更影响' }
      ]
    },
    {
      id: 'information',
      name: 'C 信息系统架构',
      alias: 'Phase C: Information Systems Architecture',
      inputs: [
        { id: 'c1', name: '架构愿景', desc: '架构方向' },
        { id: 'c2', name: '目标业务架构', desc: '业务架构输出' },
        { id: 'c3', name: '现有架构描述', desc: '基线系统架构' },
        { id: 'c4', name: '架构原则', desc: '设计约束' },
        { id: 'c5', name: '变更请求', desc: '已批准的变更' }
      ],
      outputs: [
        { id: 'c6', name: '目标数据架构', desc: '数据架构视图' },
        { id: 'c7', name: '目标应用架构', desc: '应用架构视图' },
        { id: 'c8', name: '数据架构组件', desc: '数据模型/主数据' },
        { id: 'c9', name: '应用架构组件', desc: '应用组件和接口' },
        { id: 'c10', name: '系统矩阵', desc: '系统关系矩阵' },
        { id: 'c11', name: '信息系统路线图', desc: '数据和应用的变更计划' },
        { id: 'c12', name: '影响评估', desc: '变更影响分析' }
      ]
    },
    {
      id: 'technology',
      name: 'D 技术架构',
      alias: 'Phase D: Technology Architecture',
      inputs: [
        { id: 'd1', name: '架构愿景', desc: '技术架构方向' },
        { id: 'd2', name: '目标业务架构', desc: '业务层输出' },
        { id: 'd3', name: '目标信息系统架构', desc: '系统和数据架构' },
        { id: 'd4', name: '现有架构描述', desc: '基线技术架构' },
        { id: 'd5', name: '架构原则', desc: '技术约束' },
        { id: 'd6', name: '变更请求', desc: '已批准的变更' }
      ],
      outputs: [
        { id: 'd7', name: '目标技术架构', desc: '完整技术架构' },
        { id: 'd8', name: '技术架构组件', desc: '平台服务/中间件' },
        { id: 'd9', name: '技术标准清单', desc: '技术规范和标准' },
        { id: 'd10', name: '技术路线图', desc: '技术平台变更计划' },
        { id: 'd11', name: '技术架构原则', desc: '技术设计原则' },
        { id: 'd12', name: '影响评估', desc: '技术变更影响' }
      ]
    },
    {
      id: 'opportunities',
      name: 'E 机会与解决方案',
      alias: 'Phase E: Opportunities & Solutions',
      inputs: [
        { id: 'e1', name: '架构愿景', desc: '战略方向' },
        { id: 'e2', name: '业务架构', desc: '业务层输出' },
        { id: 'e3', name: '信息系统架构', desc: '系统层输出' },
        { id: 'e4', name: '技术架构', desc: '技术层输出' },
        { id: 'e5', name: '业务路线图', desc: '业务变更计划' },
        { id: 'e6', name: '解决方案路线图', desc: '现有能力规划' }
      ],
      outputs: [
        { id: 'e7', name: '候选架构路线图', desc: '综合转型路径' },
        { id: 'e8', name: '实施Factor', desc: '实施考量因素' },
        { id: 'e9', name: '解决方案构建块', desc: '解决方案组件' },
        { id: 'e10', name: '实施的积压', desc: '待实施项目清单' },
        { id: 'e11', name: '迁移计划概要', desc: '过渡期规划' },
        { id: 'e12', name: '解决方案架构', desc: '详细解决方案设计' }
      ]
    },
    {
      id: 'migration',
      name: 'F 迁移规划',
      alias: 'Phase F: Migration Planning',
      inputs: [
        { id: 'f1', name: '架构愿景', desc: '战略架构' },
        { id: 'f2', name: '实施路线图', desc: '转型路径' },
        { id: 'f3', name: '实施的积压', desc: '项目清单' },
        { id: 'f4', name: '业务战略/IT战略', desc: '战略驱动因素' },
        { id: 'f5', name: '实施资源需求', desc: '资源和能力要求' },
        { id: 'f6', name: '实施约束', desc: '时间和预算约束' }
      ],
      outputs: [
        { id: 'f7', name: '最终架构路线图', desc: '完整的转型计划' },
        { id: 'f8', name: '实施计划', desc: '详细的迁移计划' },
        { id: 'f9', name: '项目章程', desc: '正式项目启动文档' },
        { id: 'f10', name: '实施迁移路线图', desc: '分阶段实施计划' },
        { id: 'f11', name: '架构合同', desc: '供应商/承包商协议' }
      ]
    },
    {
      id: 'governance',
      name: 'G 实施治理',
      alias: 'Phase G: Implementation Governance',
      inputs: [
        { id: 'g1', name: '架构愿景', desc: '目标架构' },
        { id: 'g2', name: '实施计划', desc: '迁移计划' },
        { id: 'g3', name: '架构合同', desc: '治理协议' },
        { id: 'g4', name: '实施治理框架', desc: '监控流程' },
        { id: 'g5', name: '解决方案架构', desc: '实施细节' }
      ],
      outputs: [
        { id: 'g6', name: '架构合同遵从性评估', desc: '合规性检查结果' },
        { id: 'g7', name: '实施指导', desc: '架构实施指南' },
        { id: 'g8', name: '架构变更申请', desc: '变更需求' },
        { id: 'g9', name: '更新架构文档', desc: '架构资产更新' },
        { id: 'g10', name: '治理有效性报告', desc: '架构治理评估' }
      ]
    },
    {
      id: 'change',
      name: 'H 架构变更管理',
      alias: 'Phase H: Architecture Change Management',
      inputs: [
        { id: 'h1', name: '架构愿景', desc: '当前架构' },
        { id: 'h2', name: '架构路线图', desc: '规划变更' },
        { id: 'h3', name: '架构变更请求', desc: '变更需求' },
        { id: 'h4', name: '治理日志', desc: '治理记录' },
        { id: 'h5', name: '实施状态', desc: '项目进展' },
        { id: 'h6', name: '需求存档', desc: '业务需求库' }
      ],
      outputs: [
        { id: 'h7', name: '更新架构愿景', desc: '修订后的架构' },
        { id: 'h8', name: '架构变更请求', desc: '新变更需求' },
        { id: 'h9', name: '架构-impact评估', desc: '变更影响评估' },
        { id: 'h10', name: '变更架构原则', desc: '更新后的原则' },
        { id: 'h11', name: '架构治理框架更新', desc: '治理流程更新' },
        { id: 'h12', name: '架构文档更新', desc: '文档版本更新' }
      ]
    }
  ]
}
