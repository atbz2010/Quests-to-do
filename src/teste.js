import { useState } from "react";


export default function AddQuest(props) {


 // Guarda o texto digitado pelo usuário
 const [title, setTitle] = useState("");


 // Função para adicionar uma missão
 function handleAdd() {


   // Impede adicionar uma missão vazia
   if (!title.trim()) return;


   // Envia a missão para o App.js
   props.saveAddQuest(title);


   // Limpa o campo depois de adicionar
   setTitle("");
 }


 return (
   <div className="flex gap-4 items-center">


     <input
       type="text"
       placeholder="Digite uma missão"
       value={title}
       onChange={(e) => setTitle(e.target.value)}
       className="input input-bordered"
       style={{
         backgroundColor: "white",
         color: "black",
         padding: "10px",
         borderRadius: "5px",
         border: "1px solid gray"
       }}
     />


     <button
       onClick={handleAdd}
       className="btn btn-primary"
       style={{
         padding: "10px 15px",
         cursor: "pointer"
       }}
     >
       +
     </button>


   </div>
 );
}