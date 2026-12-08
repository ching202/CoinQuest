export const scenarios = {
  'BB-01': { id: 'BB-01', title: 'Positive balance (optional replay)', technique: 'Equivalence partitioning', xp: 670,
    income: [150], expenses: [7.5, 12.5], expected: 'Income $150.00; expenses $20.00; net $130.00; savings rate 87%; 1 income and 2 expense transactions.' },
  'BB-02': { id: 'BB-02', title: 'Equal income and expenses', technique: 'Equivalence partitioning', xp: 99,
    income: [500], expenses: [500], expected: 'Income $500.00; expenses $500.00; net $0.00; savings rate 0%.' },
  'BB-03': { id: 'BB-03', title: 'Negative balance', technique: 'Equivalence partitioning', xp: 99,
    income: [100], expenses: [150], expected: 'Income $100.00; expenses $150.00; net $-50.00; savings rate -50%.' },
  'BB-09': { id: 'BB-09', title: 'Below achievement threshold', technique: 'Boundary value analysis', xp: 99,
    income: [150], expenses: [20], expected: 'Profile shows 99 XP. Browser Test Badge requires 100 XP and says Locked.' },
  'BB-10': { id: 'BB-10', title: 'At achievement threshold', technique: 'Boundary value analysis', xp: 100,
    income: [150], expenses: [20], expected: 'Profile shows 100 XP. Browser Test Badge requires 100 XP and says Unlocked.' },
  'BB-11': { id: 'BB-11', title: 'Above achievement threshold', technique: 'Boundary value analysis', xp: 101,
    income: [150], expenses: [20], expected: 'Profile shows 101 XP. Browser Test Badge requires 100 XP and says Unlocked.' },
  'BB-04': { id: 'BB-04', title: 'Zero income', technique: 'Equivalence partitioning', xp: 90,
    income: [], expenses: [50], expected: 'Income $0.00; expenses $50.00; net $-50.00; savings rate 0%; no NaN or Infinity.' },
  'BB-05': { id: 'BB-05', title: 'Empty transactions', technique: 'Equivalence partitioning', xp: 90,
    income: [], expenses: [], expected: 'Income, expenses and net $0.00; savings rate 0%; zero income and expense transactions.' },
  'BB-12': { id: 'BB-12', title: 'Below savings target', technique: 'Boundary value analysis', xp: 90,
    income: [], expenses: [], saved: 99, target: 100, expected: 'Browser Savings Goal shows $99.00 saved of $100.00 and 99% complete.' },
  'BB-13': { id: 'BB-13', title: 'At savings target', technique: 'Boundary value analysis', xp: 90,
    income: [], expenses: [], saved: 100, target: 100, expected: 'Browser Savings Goal shows $100.00 saved of $100.00 and 100% complete.' },
  'BB-14': { id: 'BB-14', title: 'Above savings target', technique: 'Boundary value analysis', xp: 90,
    income: [], expenses: [], saved: 101, target: 100, expected: 'Browser Savings Goal shows $101.00 saved of $100.00 and progress capped at 100%.' },
  'BB-15': { id: 'BB-15', title: 'Completed quest display and reload', technique: 'Equivalence partitioning / state transition', xp: 90,
    income: [], expenses: [], completed: true, expected: 'Plan a budget appears only under Completed Quests, with no Complete Quest button. Reload keeps XP 90 and the same classification; this does not test a live save.' },
  'BB-16': { id: 'BB-16', title: 'Incomplete quest stays available', technique: 'Equivalence partitioning', xp: 90,
    income: [], expenses: [], completed: false, expected: 'Plan a budget appears only under Available Quests with a Complete Quest button. No completed card. Do not click: writes remain disabled.' },
  'BB-18': { id: 'BB-18', title: 'Transaction retrieval failure', technique: 'Equivalence partitioning / error handling', xp: 90,
    income: [], expenses: [], errors: { transactions: { message: 'Controlled browser transaction read failure' } },
    expected: 'Proposed ST-03 requirement: the application visibly distinguishes an unavailable transaction read from a successful empty $0 result. The fixture panel and developer console do not count as app error feedback.' },
}

export function getScenario(id = 'BB-02') {
  if (!Object.hasOwn(scenarios, id)) throw new Error(`Unknown browser scenario: ${id}`)
  return structuredClone(scenarios[id])
}

export function createDataset(id) {
  const scenario = getScenario(id)
  const makeTransaction = (type, amount, index) => ({
    id: `${type}-${index}`, user_id: 'browser-student', type, amount,
    category: `${type === 'income' ? 'Income' : 'Expense'} fixture ${index + 1}`,
    description: `Synthetic ${scenario.id} data`, created_at: `2026-01-0${index + 1}T12:00:00Z`,
  })
  return {
    profiles: [{ id: 'browser-student', username: 'Browser Test Student', email: 'student@example.test',
      xp: scenario.xp, level: scenario.xp < 100 ? 1 : scenario.xp < 200 ? 2 : 7 }],
    transactions: [...scenario.income.map((n, i) => makeTransaction('income', n, i)),
      ...scenario.expenses.map((n, i) => makeTransaction('expense', n, i))],
    achievements: [{ id: 'browser-badge', name: 'Browser Test Badge', xp_required: 100, badge_icon: '★' }],
    quests: Object.hasOwn(scenario, 'completed') ? [{ id: 'budget-quest', title: 'Plan a budget', description: 'Synthetic quest classification fixture', xp_reward: 10 }] : [],
    user_quests: Object.hasOwn(scenario, 'completed') ? [{ id: 'completion-record', user_id: 'browser-student', quest_id: 'budget-quest', completed: scenario.completed }] : [],
    savings_goals: Object.hasOwn(scenario, 'saved') ? [{ id: 'browser-goal', user_id: 'browser-student', goal_name: 'Browser Savings Goal', current_amount: scenario.saved, target_amount: scenario.target, created_at: '2026-01-01T12:00:00Z' }] : [],
  }
}
