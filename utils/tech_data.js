// TOGAF ADM 技术方法数据
module.exports = {
  categories: [
    {
      id: 'general',
      name: 'ADM 通用技术',
      description: '贯穿整个ADM周期的通用技术和方法',
      items: [
        {
          id: 't1',
          name: '架构原则制定',
          definition: '定义指导企业架构决策的基本原则，确保架构活动与企业业务目标保持一致',
          applicable: '全周期(Preliminary-H)',
          keywords: ['原则', '治理', '决策', '约束']
        },
        {
          id: 't2',
          name: '利益相关者管理',
          definition: '识别、分析和管理所有架构活动的利益相关者，确保各方需求得到满足',
          applicable: '全周期(A-H)',
          keywords: ['干系人', '需求', '沟通', '共识']
        },
        {
          id: 't3',
          name: '架构分块',
          definition: '将复杂架构分解为可管理的块(block)，便于理解和实施',
          applicable: '全周期(B-D)',
          keywords: ['模块化', '分解', '层次化', '复用']
        },
        {
          id: 't4',
          name: '差距分析',
          definition: '对比目标架构与基线架构，识别需要弥合的差距',
          applicable: 'B, C, D, E',
          keywords: ['基线', '目标', '差距', 'Gap Analysis']
        },
        {
          id: 't5',
          name: '过渡架构',
          definition: '定义从当前状态到目标状态过渡的中间架构阶段',
          applicable: 'E, F, G',
          keywords: ['过渡', '增量', '里程碑', '路线图']
        },
        {
          id: 't6',
          name: '架构权衡分析',
          definition: '在多个候选方案中进行质量和属性权衡分析',
          applicable: '全周期(A-D)',
          keywords: ['权衡', '评估', '决策', 'trade-off']
        }
      ]
    },
    {
      id: 'phase',
      name: '阶段专用技术',
      description: '特定ADM阶段使用的专用技术方法',
      items: [
        {
          id: 't7',
          name: '业务场景技术',
          definition: '通过描述业务场景来识别业务需求和IT支持需求',
          applicable: 'A, B',
          keywords: ['场景', '用例', '需求', 'Business Scenarios']
        },
        {
          id: 't8',
          name: '业务能力映射',
          definition: '将业务流程和组织结构映射到业务能力模型',
          applicable: 'B',
          keywords: ['能力', '映射', '价值流', 'Capability']
        },
        {
          id: 't9',
          name: '价值流映射',
          definition: '可视化业务价值交付的流程，识别增值和非增值活动',
          applicable: 'B',
          keywords: ['价值', '流程', '优化', 'Value Stream']
        },
        {
          id: 't10',
          name: '数据映射',
          definition: '建立数据实体之间的关系，定义数据架构蓝图',
          applicable: 'C',
          keywords: ['数据模型', '主数据', '血缘', 'Data Mapping']
        },
        {
          id: 't11',
          name: '应用组合分析',
          definition: '评估现有应用组合，确定应用整合和淘汰策略',
          applicable: 'C, E',
          keywords: ['应用', '组合', '整合', '淘汰', 'Portfolio']
        },
        {
          id: 't12',
          name: '技术组合分析',
          definition: '评估技术基础设施，制定标准化和整合策略',
          applicable: 'D',
          keywords: ['技术', '标准化', '平台', 'Technology Portfolio']
        },
        {
          id: 't13',
          name: '增量实施规划',
          definition: '将架构分解为可管理的增量，分阶段实施',
          applicable: 'E, F',
          keywords: ['增量', '迭代', '分阶段', 'Increment']
        },
        {
          id: 't14',
          name: '风险管理与缓解',
          definition: '识别架构实施风险，制定缓解策略',
          applicable: 'E, F, G',
          keywords: ['风险', '缓解', '应急预案', 'Risk']
        }
      ]
    },
    {
      id: 'governance',
      name: '架构治理技术',
      description: '用于架构治理和合规管理的技术方法',
      items: [
        {
          id: 't15',
          name: '架构评审',
          definition: '在关键里程碑点进行架构合规性和质量评审',
          applicable: 'G, H',
          keywords: ['评审', '合规', '审查', 'Review']
        },
        {
          id: 't16',
          name: '架构契约',
          definition: '建立业务与IT之间的正式协议，明确期望和责任',
          applicable: 'F, G',
          keywords: ['契约', '协议', 'SLA', 'Contract']
        },
        {
          id: 't17',
          name: '架构委员会运作',
          definition: '建立和运作架构评审委员会进行决策和治理',
          applicable: 'G, H',
          keywords: ['委员会', '决策', '治理', 'Board']
        },
        {
          id: 't18',
          name: '变更管理流程',
          definition: '建立架构变更的评估、审批和实施流程',
          applicable: 'H',
          keywords: ['变更', '流程', 'CMDB', 'Change Management']
        },
        {
          id: 't19',
          name: '合规性评估',
          definition: '评估实施项目与架构标准的一致性',
          applicable: 'G',
          keywords: ['合规', '评估', '审计', 'Compliance']
        }
      ]
    },
    {
      id: 'reference',
      name: '合规与参考技术',
      description: 'TOGAF框架中的参考模型和标准技术',
      items: [
        {
          id: 't20',
          name: 'ADM资源适配器',
          definition: '使用TOGAF提供的技术参考和最佳实践指导架构活动',
          applicable: '全周期',
          keywords: ['TOGAF', '参考', '适配', 'Adapter']
        },
        {
          id: 't21',
          name: '架构工件关系',
          definition: '理解和使用TOGAF ADM中的工件及其关系',
          applicable: '全周期',
          keywords: ['工件', '交付物', '关系', 'Artifact']
        },
        {
          id: 't22',
          name: '企业连续体',
          definition: '从通用到特定的架构和解决方案连续统一体',
          applicable: '全周期',
          keywords: ['连续体', '层次', '通用性', 'Enterprise Continuum']
        },
        {
          id: 't23',
          name: '集成信息基础设施参考架构',
          definition: '提供集成的技术基础设施参考模型',
          applicable: 'D',
          keywords: ['III-RAM', '集成', '基础设施', 'Reference']
        },
        {
          id: 't24',
          name: '架构成熟度模型',
          definition: '评估和改进企业架构能力的成熟度框架',
          applicable: 'Preliminary',
          keywords: ['成熟度', 'CMM', '评估', 'Maturity']
        },
        {
          id: 't25',
          name: '需求分管理',
          definition: 'TOGAF需求管理的流程、工具和技术',
          applicable: 'Phase A-H',
          keywords: ['需求', '管理', '追溯', 'Requirements']
        }
      ]
    }
  ]
}
