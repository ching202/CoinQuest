// This test service has no network client, credentials, storage writes, or RPC implementation.
export function createReadOnlyClient(dataset, { errors = {} } = {}) {
  return {
    from(table) {
      if (!Object.hasOwn(dataset, table)) throw new Error(`Unknown fixture table: ${table}`)
      let orderBy
      let ascending = true
      const query = {
        select(columns) {
          if (columns !== '*') throw new Error('This fixture adapter supports select(*) only')
          return query
        },
        order(column, options = {}) { orderBy = column; ascending = options.ascending !== false; return query },
        then(resolve, reject) {
          if (Object.hasOwn(errors, table)) return Promise.resolve({ data: null, error: structuredClone(errors[table]) }).then(resolve, reject)
          const rows = structuredClone(dataset[table])
          if (orderBy) rows.sort((a, b) => (a[orderBy] < b[orderBy] ? -1 : a[orderBy] > b[orderBy] ? 1 : 0) * (ascending ? 1 : -1))
          return Promise.resolve({ data: rows, error: null }).then(resolve, reject)
        },
      }
      return query
    },
    async rpc() { return { data: null, error: { message: 'Quest writes are disabled in browser fixture mode.' } } },
  }
}
