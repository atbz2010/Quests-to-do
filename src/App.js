import { useState } from "react";
import AddQuest from "./teste";
import QuestList from "./QuestList";


function App() {


 // 1. Recuperar as missões do localStorage
 const [quests, setQuests] = useState(() => {
   const savedQuests = localStorage.getItem("quests");


   return savedQuests ? JSON.parse(savedQuests) : [];
 });




 // 2. Adicionar uma missão
 function saveAddQuest(title) {


   if (!title || !title.trim()) return;


   let auxQuests = [...quests];


   const id = auxQuests.length
     ? Math.max(...auxQuests.map(quest => quest.id)) + 1
     : 1;


   const createdQuest = {
     id: id,
     title: title.trim(),
     status: "aberto",
     created_at: new Date().toUTCString()
   };


   auxQuests.push(createdQuest);


   localStorage.setItem("quests", JSON.stringify(auxQuests));


   setQuests(auxQuests);
 }




 // 3. Editar uma missão
 function saveEditQuest(quest, title) {


   let auxQuests = [...quests];


   const editedQuest = {
     ...quest,
     title: title.trim() || quest.title
   };


   const position = auxQuests.findIndex(
     item => item.id === quest.id
   );


   if (position === -1) return;


   auxQuests.splice(position, 1, editedQuest);


   localStorage.setItem("quests", JSON.stringify(auxQuests));


   setQuests(auxQuests);
 }




 // 4. Concluir uma missão
 function saveConcludedQuest(quest) {


   let auxQuests = [...quests];


   const editedQuest = {
     ...quest,
     status: "concluido"
   };


   const position = auxQuests.findIndex(
     item => item.id === quest.id
   );


   if (position === -1) return;


   auxQuests.splice(position, 1, editedQuest);


   localStorage.setItem("quests", JSON.stringify(auxQuests));


   setQuests(auxQuests);
 }




 // 5. Excluir uma missão
 function saveDeleteQuest(quest) {


   if (quest.status === "concluido") return;


   const filterAuxQuests = quests.filter(
     auxQuest => auxQuest.id !== quest.id
   );


   localStorage.setItem(
     "quests",
     JSON.stringify(filterAuxQuests)
   );


   setQuests(filterAuxQuests);
 }




 // 6. Separar as missões concluídas
 const concludedQuests = quests.filter(
   quest => quest.status === "concluido"
 );




 // 7. Separar as missões abertas
 const notConcludedQuests = quests.filter(
   quest => quest.status === "aberto"
 );




 // 8. Mostrar a aplicação
 return (
   <div className="flex flex-col items-center gap-5 p-10">


     <h1 className="text-5xl font-bold">
       Quests To Do
     </h1>


     <AddQuest saveAddQuest={saveAddQuest} />


     <div className="flex flex-col gap-4 w-full">


       <h2 className="text-2xl font-bold">
         Abertas
       </h2>


       <QuestList
         quests={notConcludedQuests}
         saveEditQuest={saveEditQuest}
         saveConcludedQuest={saveConcludedQuest}
         saveDeleteQuest={saveDeleteQuest}
       />


     </div>


     <div className="flex flex-col gap-4 w-full">


       <h2 className="text-2xl font-bold">
         Concluídas
       </h2>


       <QuestList
         quests={concludedQuests}
         saveEditQuest={saveEditQuest}
         saveConcludedQuest={saveConcludedQuest}
         saveDeleteQuest={saveDeleteQuest}
       />


     </div>


   </div>
 );
}


export default App;