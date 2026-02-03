import { url } from "../url.js"
import { guard } from "../guard.js"
import { d, table , template, fragment} from "../user/user.js"

const check = d.querySelectorAll((".alldelete"))
const btnLogout = d.getElementById("btn-logout")

let session =guard()

const getAll = async ()=> {
    try{
        const res = await fetch(`${url}/tasks`)
        
        const json = await res.json()
        if(!res.ok) throw("no se conecto con la api")
            
        json.forEach(element => {
                template.querySelector(".name-task").textContent = element.name
                template.querySelector(".category").textContent = element.typeTask
                template.querySelector(".priority").textContent = element.priority
                template.querySelector(".status").textContent = element.status

                

                let clone = d.importNode(template,true)
                fragment.appendChild(clone)
                  
        });
        
        table.appendChild(fragment) 
           
    }catch(err){err}
}    

d.addEventListener("DOMContentLoaded", getAll)

d.addEventListener("click",async e => {
    if(e.target.matches(".btn-delete")){
        console.log(e)
        let isDelete = confirm(`¿Are you sure you want to delete?` )
        if(isDelete){
            const isDeletes = Array.from(check).map(cb => cb.value);
            if(isDeletes.length === 0){
                console.log("There are no items to remove.")
                return
            }
            try {
                const res = await idsParaEliminar.map(id => 
            fetch(`${url}/tasks/${id}`, {
                method: 'DELETE'
            }))
            
            if(!res.ok) throw ("Error with the url")
            location.reload()
            }catch(err){err}
            

        }
    }
})

btnLogout.addEventListener("click", () => {
  localStorage.removeItem("session");
  window.location.href = "../index.html";
});
