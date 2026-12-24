const step0 = 'step 0 - start'
const step1 = 'step 1 - run'
const step2 = 'step 2 - run'
const stepDone = 'step Done'

const start = (callback) => {
  setTimeout(() => {
    console.log(step0)
    let event = callback() //呼叫傳入的callback ->stepEvent1
    event(stepEvent2) //執行stepEvent1的回傳值，並將stepEvent2作為回調傳遞進去
  }, 500)
}

const stepEvent1 = () => {
  return (callback) => {
    console.log(step1)
    let event = callback(stepEventDone) //呼叫stepEvent2，並將stepEventDone作為回調傳遞進去
    event() //執行stepEvent2的回傳值
  }
}

const stepEvent2 = (callback) => {
  return () => {
    setTimeout(() => {
      console.log(step2)
      callback() //執行stepEventDone的回傳值
    }, 500)
  }
}

const stepEventDone = () => {
  return console.log(stepDone)
}

start(stepEvent1)
