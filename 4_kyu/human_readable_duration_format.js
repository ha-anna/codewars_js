function formatDuration(seconds) {
  if (seconds === 0) return 'now'
  const time = {year: 31536000, day: 86400, hour: 3600, minute: 60, second: 1}
  const res = []
  
  for(let key in time) {
    if (seconds >= time[key]) {
      let t = Math.floor(seconds/time[key])
      res.push(t += (t > 1) ? " " + key + "s" : " " + key )
      seconds = seconds % time[key]
    }
  }
  return res.length > 1 ? res.join(", ").replace(/,([^,]*)$/, ' and'+'$1') : res[0]
}