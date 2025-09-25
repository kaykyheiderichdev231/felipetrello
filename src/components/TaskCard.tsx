type CardStatus = "TODO" | "DOING" | "DONE";

type TaskCardProps = {
  title: string;
  status: CardStatus;
  onEdit?: () => void;
};

export default function TaskCard({ title, status, onEdit }: TaskCardProps) {
  const isDone = status === "DONE";

  return (
    <div className="rounded-2xl border border-zinc-300 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span
          className={`text-xs px-2 py-0.5 rounded ${
            isDone
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-3 flex gap-2">
        <button
          className="btn"
          onClick={onEdit}
          disabled={isDone}             // <- desabilita quando DONE
          title={isDone ? "Card está DONE" : "Editar"}
        >
          Editar
        </button>

        <button className="btn">Excluir</button>
      </div>
    </div>
  );
}
