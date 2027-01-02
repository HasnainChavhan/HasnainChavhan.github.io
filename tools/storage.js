const database = 'mhc-report-library-v1'
async function transact(mode, action) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open(database, 1)
    request.onupgradeneeded = () => request.result.createObjectStore('reports', {keyPath: 'id'})
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('reports', mode)
      const request = action(tx.objectStore('reports'))
      tx.oncomplete = () => resolve(request.result)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    db.close()
  }
}

export function saveReport(app, tables) {
  const title = prompt('Name this report. The full results will be saved unencrypted in this browser. Avoid sensitive data.', new Date().toLocaleDateString())
  if (!title?.trim()) return
  const item = {id: crypto.randomUUID(), title: title.trim().slice(0,100), app, time: Date.now(), tables}
  if (JSON.stringify(item).length > 4000000) throw Error('Report exceeds the local limit. Use Export all tables.')
  return transact('readwrite', store => store.add(item))
}

export const removeReport = id => transact('readwrite', store => store.delete(id))
export const getReport = id => transact('readonly', store => store.get(id))
export const listReports = async () => {
  const reports = []
  await transact('readonly', store => {
    const request = store.openCursor()
    request.onsuccess = () => {
      const cursor = request.result
      if (!cursor) return
      const {id, app, time, title} = cursor.value
      reports.push({id, app, time, title})
      cursor.continue()
    }
    return request
  })
  return reports.sort((a,b) => b.time - a.time)
}

export async function registerOffline(){
  if(!('serviceWorker' in navigator)) return false
  const registration = await navigator.serviceWorker.register('/tools/sw.js',{scope:'/tools/', updateViaCache:'none'})
  if(registration.active) return true
  return Promise.race([
    navigator.serviceWorker.ready.then(()=>true),
    new Promise(resolve=>setTimeout(()=>resolve(false),20000))
  ])
}
