import QuestItem from "./QuestItem";

export default function QuestList(props) {
 return (
   <div className="flex flex-col gap-4">
     {props.quests.map((quest) => (
       <QuestItem
         key={quest.id}
         quest={quest}
         saveEditQuest={props.saveEditQuest}
         saveConcludedQuest={props.saveConcludedQuest}
         saveDeleteQuest={props.saveDeleteQuest}
       />
     ))}
   </div>
 );
}