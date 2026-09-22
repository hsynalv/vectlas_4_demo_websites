import { Navigate, useParams } from "react-router-dom";
import { Liva, Nova, Arven, Atlas } from "../demos/ShowcaseDemos.jsx";
import { Mola, Deniz } from "../demos/CharacterDemos.jsx";
import { FormDental, Monogram } from "../demos/SignatureDemos.jsx";
const demos = {
  "dental-signature": FormDental,
  "lawyer-signature": Monogram,
  "dental-boutique": Mola,
  "lawyer-personal": Deniz,
  "dental-light": Liva,
  "dental-dark": Nova,
  "lawyer-classic": Arven,
  "lawyer-modern": Atlas,
};
export default function DemoPage() {
  const { templateId } = useParams();
  const Demo = demos[templateId];
  return Demo ? <Demo key={templateId} /> : <Navigate to="/" replace />;
}
