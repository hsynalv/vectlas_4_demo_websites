import { Navigate, useParams } from "react-router-dom";
import { Liva, Nova, Arven, Atlas } from "../demos/ShowcaseDemos.jsx";
const demos = {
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
