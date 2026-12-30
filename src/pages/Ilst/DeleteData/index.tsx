import PolicyPage from "../PolicyPage";
import { policies } from "./content";

/** /ilst/excluir-dados: link de exclusão de dados para o Play Console. */
export default function IlstDeleteData() {
  return <PolicyPage path="/ilst/excluir-dados" policies={policies} orderedSections={[0]} />;
}
