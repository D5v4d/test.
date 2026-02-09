import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./UserSelect.module.css";

type UserSelectProps = {
  user?: number;
  idx: number;
};

// data type for options
type Options = {
  id: number;
  name: number;
};

function UserSelect(props: UserSelectProps) {
  const dispatch = useDispatch();
  const todos = useSelector((state: { list: { todos: any[] } }) => state.list.todos);
  const [options, setOptions] = React.useState<Options[]>([]); // hooks should be at the top level and add data typing.

  React.useEffect(() => {
    // it is better to use an asynchronous function and assign it a value for unmounting and error handling.
    const loadUsers = async () => { 
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!res.ok) throw new Error('Error') // causing an error
        const users = await res.json();
        setOptions(users);
      } catch (err: any) {
        console.error("Ошибка:", err.message);
      }
    };

    loadUsers();
  }, []);

  const { idx } = props;
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const changedTodos = todos.map((t) => {
      const res = { ...t };
      if (res.id == idx) {
        // id verification
        console.log("props.user", props.user);
        res.user = e.target.value;
      }
      return res;
    });
    dispatch({ type: "CHANGE_TODO", payload: changedTodos });
  };

  return (
    <select name="user" className={styles.user} onChange={handleChange}>
      {/*you need to add a key by id*/}
      {options.map((user, id) => (
        <option key={id} value={user.id}>
          {user.name}
        </option>
      ))}
    </select>
  );
}

export default UserSelect;
