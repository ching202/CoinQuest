import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../src/App.jsx'
import { getScenario, scenarios } from './scenarios.mjs'
import './panel.css'

const selectedCase = new URLSearchParams(window.location.search).get('case') || 'BB-02'
const scenario = getScenario(selectedCase)
const panel = document.getElementById('fixture-panel')
panel.className = 'fixture-panel'
const title = document.createElement('h1')
title.textContent = 'CoinQuest — local browser test fixtures'
const warning = document.createElement('p')
warning.textContent = 'SIMULATED SERVICE • Real corrected App.jsx renders below • No Supabase calls or database writes • No results recorded automatically'
const label = document.createElement('label')
label.htmlFor = 'scenario-select'
label.textContent = 'Choose one case: '
const select = document.createElement('select')
select.id = 'scenario-select'
for (const item of Object.values(scenarios)) {
  const option = document.createElement('option')
  option.value = item.id
  option.textContent = `${item.id} — ${item.title}`
  option.selected = item.id === selectedCase
  select.append(option)
}
select.addEventListener('change', () => {
  const url = new URL(window.location.href)
  url.searchParams.set('case', select.value)
  window.location.assign(url.toString())
})
const metadata = document.createElement('p')
metadata.textContent = `Active: ${scenario.id} | ${scenario.technique} | fixture XP: ${scenario.xp} | App baseline: 6582a3b`
const data = document.createElement('p')
data.textContent = `Fixture records: income [${scenario.income.join(', ')}]; expenses [${scenario.expenses.join(', ')}]; achievement threshold 100 XP.`
if (Object.hasOwn(scenario, 'saved')) data.textContent += ` Savings: ${scenario.saved}/${scenario.target}.`
if (Object.hasOwn(scenario, 'completed')) data.textContent += ` Quest completion flag: ${scenario.completed}. Writes disabled.`
if (scenario.errors?.transactions) data.textContent += ' Injected transaction read error; inspect the app below for visible error feedback.'
const details = document.createElement('details')
const summary = document.createElement('summary')
summary.textContent = 'Show expected result after observing the application'
const expected = document.createElement('p')
expected.textContent = scenario.expected
details.append(summary, expected)
const reminder = document.createElement('p')
reminder.textContent = 'Read the actual dashboard or achievement card, compare with the case, capture a screenshot, and write your own result. Case changes reload and reset the fixtures.'
panel.append(title, warning, label, select, metadata, data, details, reminder)
document.title = `CoinQuest browser test — ${selectedCase}`
createRoot(document.getElementById('root')).render(createElement(App))
