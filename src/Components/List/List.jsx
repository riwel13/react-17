
import css from "./List.module.css";

function List ({contacts, onDelete}) {
    // handleClick = (e) => {
    //     const contact = e.target.closest("li").id
    //     this.props.onDelete(contact)
    // }

    return (
      <ul className={css.ul}>
        {contacts.map((item) => {
          return (
            <li className={css.li} key={item.id} id={item.id}>
              <p>name: {item.name}</p> 
              <p>phone number: {item.number}</p>
              <button onClick={onDelete}>delete</button>
            </li>
          );
        })}
      </ul>
    );
  
}

export default List;
