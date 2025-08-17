const logBox = document.getElementById('log')

document.getElementById("wa-start").addEventListener("click", async () => {
    let msg = await window.electronAPI.startWaBot()
    console.log('start-wa-bot')
    logBox.textContent += msg + '\n'
})

document.getElementById("wa-stop").addEventListener("click", async () => {
    let msg = await window.electronAPI.stopWaBot()
    logBox.textContent += msg + '\n'
})

window.electronAPI.onLog((data) => {
    logBox.textContent += data + '\n'
})