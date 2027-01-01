import { useLocalName } from './language';

const Name = ({ resource, id, fallback }) => useLocalName(resource, id, fallback);

export default Name;
