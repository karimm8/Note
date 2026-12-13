// variables
const inp = document.getElementById('inp')
const add = document.getElementById('add')
const divParent = document.getElementById('notes')
const items = document.querySelectorAll('.item')

const noteItems = []
let delId = null
let updId = null
let checkId = null
let editFlag = false
// locale storage

setNote = (notes) => {
    localStorage.setItem('note',JSON.stringify(notes))
}

getNote = () => {
    const aff = localStorage.getItem('note')
    return aff ? JSON.parse(aff) : []
}

let notes = getNote()

// function view notes

render = (notes) => {
    divParent.innerText = ''
    notes.forEach((element) => {
        const div = document.createElement('div')
        const p = document.createElement('p')
        const lbl = document.createElement('label')
        const mark = document.createElement('i')
        mark.classList.add('fa-solid')
        mark.classList.add('fa-circle-check')
        lbl.setAttribute('for',element.id)
        const check = document.createElement('input')
        check.type = 'checkbox'
        check.checked = element.completed
        check.setAttribute('id',element.id)
        const del = document.createElement('i')
        del.setAttribute('data-id',element.id)
        del.classList.add('fa-solid')
        del.classList.add('fa-xmark')
        const upd = document.createElement('i')
        upd.setAttribute('data-id',element.id)
        upd.classList.add('fa-solid')
        upd.classList.add("fa-pen-to-square")
        // tooltip
        const toolDel = document.createElement('span')
        const toolUpd = document.createElement('span')
        const toolMark = document.createElement('span')
        toolDel.textContent = 'Delete'
        toolUpd.textContent = 'Edit'
        toolMark.textContent = 'Mark'
        del.appendChild(toolDel)
        upd.appendChild(toolUpd)
        mark.appendChild(toolMark)
        p.textContent = element.text

        // event delete
        del.addEventListener('click',(e)=>{
            const t = e.target
            delId = t.getAttribute('data-id')
            deletNote(delId)
        })

        // event update
        upd.addEventListener('click',(e)=>{
            const t = e.target
            updId = t.getAttribute('data-id')
            inp.value = element.text
            updNote(updId)
            editFlag = true
            add.textContent = 'edit'
        })

        // event check
        check.addEventListener('click',(e)=>{
            const t = e.target
            checkId = t.getAttribute('id')
            if(t.checked){
                element.completed = true 
                p.classList.add('mark')
            }
            else {
                element.completed = false
            }
            setNote(notes)
            render(notes)
        })
        
        div.appendChild(p)
        lbl.appendChild(mark)
        div.appendChild(lbl)
        div.appendChild(check)
        div.appendChild(del)
        div.appendChild(upd)
        divParent.appendChild(div)
    });
}

render(notes)

// delete Note

deletNote = (delId) => {
    notes = notes.filter(item => item.id != delId)
    setNote(notes)
    render(notes)
}

updNote = (updId) => {
    let target = notes.filter(item => item.id == updId)[0]
    target.text = inp.value
    setNote(notes)
    render(notes)
}

// function add note

addNote = () => {
    const note = {
        id:Math.floor(Math.random()*100000),
        text:inp.value,
        completed:false
    }
    if(inp.value == ""){
        return
    }
    else if(editFlag){
        updNote(updId)
        editFlag = false
        add.textContent = '+'
        inp.value = ''
        inp.focus()
    }
    else {
        notes.push(note)
        setNote(notes)
        render(notes)
        inp.value = ""
        inp.focus()
    }
  
}

// menu Items

items.forEach((item)=>{
    item.addEventListener('click',(ele)=>{
        const t = ele.target
        t.classList.add('active')
        items.forEach((item)=>{
            item.classList.remove('active')
        })
    })
})

gestionNote = () => {
    items.forEach((item)=>{
    item.addEventListener('click',(ele)=>{
        const t = ele.target
        let allNotes = [...notes]
        if(t.textContent == 'Completed'){
            allNotes = allNotes.filter((item)=>item.completed == true)
            render(allNotes)   
        }
        else if(t.textContent == 'Active'){
            allNotes = allNotes.filter((item)=>item.completed == false)
            render(allNotes) 
        }
        else{
          render(allNotes)
        }
    })
})
}

gestionNote()

add.addEventListener('click',addNote)