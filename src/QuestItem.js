import { useState } from "react";


export default function QuestItem(props) {


 const [title, setTitle] = useState(props.quest.title);


 const [editMode, setEditMode] = useState(false);


 const concluded = props.quest.status === "concluido";




 function handleEdit() {
   if (editMode) {
     props.saveEditQuest(props.quest, title);
   }


   setEditMode(!editMode);
 }




 function handleConclude(e) {
   if (e.target.checked) {
     props.saveConcludedQuest(props.quest);
   }
 }




 function handleDelete() {
   if (concluded) return;


   props.saveDeleteQuest(props.quest);
 }




 return (
   <div
     data-testid="questItem"
     style={{
       display: "flex",
       alignItems: "center",
       gap: "15px",
       marginBottom: "10px"
     }}
   >


     <input
       type="checkbox"
       checked={concluded}
       disabled={concluded}
       onChange={handleConclude}
     />


     {editMode && !concluded ? (


       <input
         data-testid="input"
         type="text"
         value={title}
         onChange={(e) => setTitle(e.target.value)}
         style={{
           backgroundColor: "white",
           color: "black",
           padding: "8px",
           borderRadius: "5px"
         }}
       />


     ) : (


       <span
         data-testid="title"
         style={{
           textDecoration: concluded
             ? "line-through"
             : "none"
         }}
       >
         {props.quest.title}
       </span>


     )}


     {!concluded && (


       <div
         data-testid="buttons"
         style={{
           display: "flex",
           gap: "10px"
         }}
       >


         <button
           data-testid="editButton"
           onClick={handleEdit}
           style={{
             backgroundColor: "#2563eb",
             color: "white",
             padding: "6px 12px",
             borderRadius: "5px",
             cursor: "pointer"
           }}
         >
           {editMode ? "Salvar" : "Editar"}
         </button>


         <button
           onClick={handleDelete}
           style={{
             backgroundColor: "#dc2626",
             color: "white",
             padding: "6px 12px",
             borderRadius: "5px",
             cursor: "pointer"
           }}
         >
           Excluir
         </button>


       </div>


     )}


   </div>
 );
}