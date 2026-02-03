import { guard } from "../guard.js" 
import { url } from "../url.js"


const session = guard()



export const d = document
export const table = d.querySelector(".crud-table")
export const template = d.querySelector(".crud-template").content
const form = d.querySelector(".crud-form")
export const fragment = d.createDocumentFragment()
export const btnLogout = d.getElementById("btn-logout")

const getAll = async ()=> {
    try{
        const res = await fetch(`${url}/tasks`)
        
        const json = await res.json()
        if(!res.ok) throw("no se conecto con la api")
            
        json.forEach(element => {
                
                template.querySelector(".name-task").textContent = element.name
                template.querySelector(".assigne").textContent = element.assigne
                template.querySelector(".status").textContent = element.status
                template.querySelector(".priority").textContent = element.priority
                template.querySelector(".date").textContent = element.date
        
                
                template.querySelector(".edit").dataset.id = element.id
                template.querySelector(".delete").dataset.id = element.id

                let clone = d.importNode(template,true)
                if(session.name === element.assigne){
                fragment.appendChild(clone)
                    }
        });
        
        table.appendChild(fragment) 
           
    }catch(err){err}
}    

d.addEventListener("DOMContentLoaded", getAll)

d.addEventListener("submit", async e => {
    console.log(e)
    if(e.target === form){
        e.preventDefault()
        let options = {
                    method: "POST",
                    headers:{
                        "Content-Type":"application/json; charset=utf-8"
                    },
                    body:JSON.stringify({
                        name:e.target.nameTask.value,
                        typeTask:e.target.typeTask.value,
                        assigne:session.name,
                        status:"pending",
                        priority:e.target.priority.value,
                        date: new Date().toISOString()

                    })
                
                }
                
                try{
                        const res = await fetch(`${url}/tasks`, options)
                        if(!res.ok) throw ("NO se pudo acceder a la url")
                        location.reload()

                    }catch(err){err}
                }

    
})

d.addEventListener("click",async e => {
    let estados = ["process","finished"];
    let indiceActual = 0;
    if(e.target.matches(".edit")){
        indiceActual = (indiceActual + 1) % estados.length;
        let estado= estados[indiceActual]
        try{
            let op = {
                method:"PATCH",
                headers:{
                            "Content-Type":"application/json; charset=utf-8"
                        },
                body:JSON.stringify({
                    status:estado
                })        
            }
            const res = await fetch(`${url}/tasks/${e.target.dataset.id}`,op)
            const json = res.json()
            if(!res.ok) throw ("Error con la url")
            location.reload()     
                

        }catch(err){err}
    }
    if(e.target.matches(".delete")){
        let isDelete = confirm(`¿Are you sure you want to delete the ID ${e.target.dataset.id}?` )
        if(isDelete){
            try{
                let option = {
                    method:"DELETE",
                    headers:{
                                "Content-Type":"application/json; charset=utf-8"
                            }      
                }
                const res = await fetch(`${url}/tasks/${e.target.dataset.id}`,option)
                
                if(!res.ok) throw ("Error con la url")
                location.reload()   
                    

            }catch(err){err}
            }
    }
})
console.log(btnLogout)
btnLogout.addEventListener("click", () => {
    localStorage.removeItem("session");
    window.location.href = "../index.html";
});