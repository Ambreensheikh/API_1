

async function placeOrder(bookId:number,customerName:string){

fetch("https://simple-books-api.glitch.me/orders",{
    method:"POST",
    headers:{"Content-Type":"application/json",
           "Authorization":`Bearer ${token}`
    },

    body:JSON.stringify({
        "bookId":bookId,
        "customerName":customerName
    })
})  

}
