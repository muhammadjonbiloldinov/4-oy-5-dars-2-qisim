let font = document.getElementById("font")
let bg = document.getElementById("bg")
let text = document.getElementById("text")

let h1 = document.getElementById("title")
let p = document.getElementById("lorem")

font.addEventListener("input",(e)=>{
    let size = e.target.value
    h1.style.fontSize = `${+size + 10}px `
    p.style.fontSize = `${size}px `
})
bg.addEventListener("input",(e)=>{
    let bg = e.target.value
    document.body.style.backgroundColor = `${bg}`
})
text.addEventListener("input",(e)=>{
    let text = e.target.value
    h1.style.color = `${text}`
    p.style.color = `${text}`
})
