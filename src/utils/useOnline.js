import { useEffect, useState } from "react"

const useOnlineStatus = () =>{

     const [onlinestatus,setOnlineStatus] = useState(true);

     useEffect(() =>{
        window.addEventListener("offline" , () =>{
            console.log("you are not connected to internet");
            setOnlineStatus(false)

            window.addEventListener("online", () =>{
                console.log("you are connected to internet");
                setOnlineStatus(true)
            })
            
        }) 
     })


    return onlinestatus
}

export default useOnlineStatus