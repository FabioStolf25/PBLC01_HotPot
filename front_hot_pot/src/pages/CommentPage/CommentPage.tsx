import { CommentForm } from "../../components/CommentForm/CommentForm";
import "./CommentPage.css";

const eventOptions: { id: string; title: string }[] = [
  { id: "1", title: "Evento 1" },
  { id: "2", title: "Evento 2" },
  { id: "3", title: "Evento 3" },
];

export const CommentPage = () => {
  return (
    <div className="comment-page">
      <CommentForm
        eventOptions={eventOptions}
        onSubmit={(commentData) => {
          console.log("Comentário enviado:", commentData);
        }}
      />
    </div>
  );
};
