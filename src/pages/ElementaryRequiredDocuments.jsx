import RequiredDocumentsPage from '../components/program/RequiredDocumentsPage';
import { useRequiredDocuments } from '../data/requiredDocuments';

function ElementaryRequiredDocuments() {
  const requiredDocuments = useRequiredDocuments();

  return <RequiredDocumentsPage data={requiredDocuments.elementary} />;
}

export default ElementaryRequiredDocuments;
