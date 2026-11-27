import { useSelector } from "react-redux";
import ContactsItem from "../ContactsItem/ContactsItem";

import style from "./ContactsList.module.css";

function ContactsList({ setIsEditing }) {
  const contacts = useSelector((state) => state.phonebook.contacts.items);
  const filter = useSelector((state) => state.phonebook.filter);
  const isLoading = useSelector((state) => state.phonebook.contacts.isLoading);
  const error = useSelector((state) => state.phonebook.contacts.error);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );
  return (
    <>
      <p className={style.count}>Contacts count: {contacts.length}</p>
      {isLoading && <p className={style.loading}>Loading...</p>}
      {error && <p className={style.error}>{error}</p>}
      {!isLoading && (
        <ul className={style.list}>
          {filteredContacts.map((contact) => (
            <ContactsItem
              key={contact.id}
              contact={contact}
              setIsEditing={setIsEditing}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default ContactsList;
