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
    quests: [], user_quests: [], savings_goals: [],
  }
}
