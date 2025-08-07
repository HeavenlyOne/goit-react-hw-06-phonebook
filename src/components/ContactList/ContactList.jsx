import { useSelector } from 'react-redux';
import Contact from '../Contact/Contact';
import css from './ContactList.module.css';

export default function ContactList() {
  const contacts = useSelector(state => state.contacts.items);
  const filter = useSelector(state => state.filters.name);

  function filterContacts() {
    const normalizedFilter = filter.toLowerCase();
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(normalizedFilter)
    );
  }
  const filtered = filterContacts();

  return (
    <ul className={css.contactList}>
      {filtered.map(contact => (
        <li className={css.contact} key={contact.id}>
          <Contact contact={contact} />
        </li>
      ))}
    </ul>
  );
}
