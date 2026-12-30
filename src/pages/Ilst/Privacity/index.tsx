import PolicyPage from "../PolicyPage";
import { policies } from "./content";

/** /ilst/privacity é o endereço cadastrado no Play Console. */
export default function IlstPrivacity() {
  return <PolicyPage path="/ilst/privacity" policies={policies} />;
}
