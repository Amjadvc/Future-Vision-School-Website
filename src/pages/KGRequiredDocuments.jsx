import RequiredDocumentsPage from '../components/program/RequiredDocumentsPage';
import { useRequiredDocuments } from '../data/requiredDocuments';

function KGRequiredDocuments() {
  const requiredDocuments = useRequiredDocuments();

  return <RequiredDocumentsPage data={requiredDocuments.kg} />;
}

export default KGRequiredDocuments;
