import { createDataset, getScenario } from './scenarios.mjs'
import { createReadOnlyClient } from './mock-client.mjs'
const selectedCase = new URLSearchParams(window.location.search).get('case') || 'BB-02'
export const supabase = createReadOnlyClient(createDataset(selectedCase), { errors: getScenario(selectedCase).errors })
