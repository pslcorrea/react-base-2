interface TodoItemProps {
  id: string;
  label: string;
  complete: boolean;
  onComplete(): void;
  onRemove(): void;
}

export const TodoItem = ({
  id,
  label,
  complete,
  onComplete,
  onRemove,
}: TodoItemProps) => {
  return (
    <li key={id}>
      {label}
      {complete ? " concluído" : ""}
      <button onClick={onComplete}>Concluir</button>
      <button onClick={onRemove}>Remover</button>
    </li>
  );
};
