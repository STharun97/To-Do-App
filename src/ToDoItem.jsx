function ToDoItem(props) {
  return (
    <div
      onClick={() => {
        props.isChecked(props.id);
      }}
    >
      <li>{props.list}</li>
    </div>
  );
}

export default ToDoItem;
