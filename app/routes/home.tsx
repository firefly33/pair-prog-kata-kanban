import type { Route } from "./+types/home";
import { KanbanBoard } from "../components/KanbanBoard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tableau Kanban" },
    { name: "description", content: "Application Kanban pour organiser vos tâches" },
  ];
}

export default function Home() {
  return <KanbanBoard />;
}
